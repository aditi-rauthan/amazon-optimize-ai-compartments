require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

const provider = process.env.AI_PROVIDER || "gemini";

// Initialize Gemini client
let genAI = null;
if (provider === "gemini") {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
}

// Build optimization prompt
function buildPrompt(original) {
  return `
You are an Amazon listing optimizer AI.
Rewrite the provided details into:

1. Improved title (keyword-rich, readable)
2. 5 rewritten bullet points (concise)
3. Improved product description (persuasive, Amazon-compliant)
4. 3–5 new keyword suggestions

Return output ONLY as JSON with keys:
"title", "bullets", "description", "keywords"

Original Listing:
${JSON.stringify(original, null, 2)}
`;
}

async function optimize(original) {
  if (provider !== "gemini") {
    throw new Error("Gemini provider not set. Set AI_PROVIDER=gemini in .env");
  }

  const prompt = buildPrompt(original);

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash"
  });

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  try {
    const jsonStart = text.indexOf("{");
    const parsed = JSON.parse(text.slice(jsonStart));
    return parsed;
  } catch (e) {
    return { raw: text };
  }
}

module.exports = { optimize };
