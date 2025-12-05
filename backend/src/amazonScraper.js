const puppeteer = require('puppeteer');

async function fetchProductDetails(asin) {
  const url = `https://www.amazon.com/dp/${asin}`;
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0 Safari/537.36');

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });

    // Title
    const title = await page.$eval('#productTitle', el => el.innerText.trim()).catch(() => null);

    // Bullets: attempt a few selectors
    const bullets = await page.$$eval('#feature-bullets ul a, #feature-bullets ul li, #featureBullets_feature_div li, #feature-bullets ul', (els) => {
      // Flatten text nodes
      const arr = [];
      els.forEach(el => {
        const text = el.innerText || '';
        const lines = text.split('\n').map(s => s.trim()).filter(Boolean);
        lines.forEach(l => arr.push(l));
      });
      return arr.slice(0, 10);
    }).catch(() => []);

    // Description
    const description = await page.$eval('#productDescription', el => el.innerText.trim()).catch(() => null);

    // Fallback: some listings put description/overview in #aplus or #productOverview_feature_div or within data-a-expander
    if (!description) {
      const descFallback = await page.$$eval('#aplus, #aplus-desktop, #productOverview_feature_div, #productDescription_feature_div', els => {
        return els.map(e => e.innerText.trim()).join('\n\n');
      }).catch(() => '');
      if (descFallback && descFallback.trim()) {
        // Use first 2000 chars
        browser.close();
        return {
          title, bullets: bullets || [], description: descFallback.trim().slice(0, 4000),
          fetched_at: new Date().toISOString()
        };
      }
    }

    await browser.close();
    return { title, bullets: bullets || [], description, fetched_at: new Date().toISOString() };
  } catch (err) {
    await browser.close();
    throw err;
  }
}

module.exports = { fetchProductDetails };
