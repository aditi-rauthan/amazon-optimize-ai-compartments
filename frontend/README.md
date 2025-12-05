Create README.md root with this (abbreviated here; include in repo):

Project: Amazon Listing Optimizer (Node + React + MySQL)

What it does

User enters ASIN.

Backend scrapes Amazon product page (title, bullets, description).

Backend sends original text to AI; receives optimized title, bullet points, description, and keyword suggestions.

UI shows original vs optimized side-by-side.

Each optimization saved to MySQL for a per-ASIN history.

Tech choices (reasons)

Puppeteer: Amazon pages are dynamic and markup varies; headless browser yields stable results for demo scraping.

OpenAI / GPT: strong natural language rewriting. Gemini can replace this if you implement its API.

MySQL: straightforward relational DB for history; original and optimized stored as JSON columns for flexibility.

React: fast UI dev and clear side-by-side display.

Prompt used
(see aiClient.buildPrompt in source)

Amazon compliance note

Optimizer aims to produce persuasive but compliant copy. It explicitly avoids unverifiable claims (medical, illegal claims) and promotional hyperbole. Still manually review optimized text before publishing in production.

How to run

Start MySQL (docker-compose or local)

Run migration: mysql -u root -p amazon_opt < backend/src/models/migration.sql

In backend/: npm install and set .env from .env.example

npm run dev (or npm start)

In frontend/: npm install then npm run dev (or npm start)

Open frontend in browser and use

What I need from you to finish / deploy

API Key: OPENAI_API_KEY or credentials for Google Vertex/Gemini.

MySQL credentials or docker-compose access.

Tell me whether you want Puppeteer to run in the cloud (requires additional setup for headless chromium in some providers) or will run locally (works out-of-the-box).

Optionally: If you prefer the official Amazon Product Advertising API (recommended for production), provide credentials and I can switch scraping code to the API.

If you want Gemini instead of OpenAI, provide API details (or allow me to add authentication and sample request format).