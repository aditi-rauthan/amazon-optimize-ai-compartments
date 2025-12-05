const express = require('express');
const router = express.Router();
const { fetchProductDetails } = require('./amazonScraper');
const { optimize } = require('./aiClient');
const db = require('./db');

router.post('/optimize', async (req, res) => {
  const { asin } = req.body;
  if (!asin) return res.status(400).json({ error: 'ASIN required' });

  try {
    // 1. Scrape
    const original = await fetchProductDetails(asin);

    // 2. Call AI
    const optimized = await optimize(original);

    // 3. Save to DB
    const [result] = await db.query(
      'INSERT INTO optimizations (asin, original, optimized, keywords) VALUES (?, ?, ?, ?)',
      [asin, JSON.stringify(original), JSON.stringify(optimized), JSON.stringify(optimized.keywords || [])]
    );

    const id = result.insertId;
    res.json({ id, asin, original, optimized });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'server error' });
  }
});

// Get history for an ASIN
router.get('/history/:asin', async (req, res) => {
  const { asin } = req.params;
  const [rows] = await db.query('SELECT * FROM optimizations WHERE asin = ? ORDER BY created_at DESC', [asin]);
  res.json(rows);
});

// List recent optimizations
router.get('/history', async (req, res) => {
  const [rows] = await db.query('SELECT id, asin, created_at FROM optimizations ORDER BY created_at DESC LIMIT 100');
  res.json(rows);
});

module.exports = router;
