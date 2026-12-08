# Alexa – AI Chatbot for FOODORA

```
alexa-chatbot/
├── frontend/            <- copy these into your FOODORA project folder (next to index.html)
│   ├── alexa.css
│   ├── alexa.js
│   ├── alexa-knowledge.js   (edit answers here)
│   └── index-snippet.html   (lines to paste into index.html)
└── backend/             <- AI server (hides your API key)
    ├── server.js
    ├── package.json
    └── .env.example
```

## STEP 1 – Add Alexa to the website (works immediately, offline mode)
1. Copy `alexa.css`, `alexa.js`, `alexa-knowledge.js` into your FOODORA folder (same place as index.html).
2. Open `index-snippet.html`, paste the `<link>` in `<head>` and the 3 `<script>` tags before `</body>` of index.html.
3. Push to GitHub -> the 🤖 button appears bottom-right. Alexa now answers from `alexa-knowledge.js`.
4. Edit `alexa-knowledge.js` with your real restaurants, offers and policies.

## STEP 2 – Turn on real AI answers
GitHub Pages is static, so the AI part runs on a small server.
1. `cd backend && npm install`
2. Copy `.env.example` to `.env`, put your Anthropic API key (console.anthropic.com).
3. `npm start` (test locally at http://localhost:3000). Test the page with `apiUrl: "http://localhost:3000/chat"`.
4. Deploy `backend/` free on Render / Railway / Vercel (add the same env variables there).
5. In index.html set `window.ALEXA_CONFIG = { apiUrl: "https://YOUR-BACKEND/chat", name: "Alexa" }`.

If the server is down, Alexa automatically falls back to offline answers.

## How it understands your site
Each message sends Alexa the text of the page the user is viewing, plus your FAQ, so she can answer about real restaurants and offers shown on the site. Never put the API key in frontend files.
