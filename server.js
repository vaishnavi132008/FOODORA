require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;
const MODEL = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5";
const ORIGIN = process.env.ALLOWED_ORIGIN || "*";

app.use(cors({ origin: ORIGIN }));
app.use(express.json({ limit: "100kb" }));

// very small rate limiter: 20 requests / minute / IP
const hits = new Map();
app.use("/chat", (req, res, next) => {
  const now = Date.now(), ip = req.ip;
  const arr = (hits.get(ip) || []).filter(t => now - t < 60000);
  if (arr.length >= 20) return res.status(429).json({ reply: "Too many messages, please wait a minute 🙏" });
  arr.push(now); hits.set(ip, arr); next();
});

app.get("/", (_, res) => res.send("Alexa backend is running ✅"));

app.post("/chat", async (req, res) => {
  try {
    const { message, history = [], page = {}, kb = {} } = req.body || {};
    if (!message || typeof message !== "string") return res.status(400).json({ reply: "Please type a message." });

    const system = `You are Alexa, the friendly AI assistant of the FOODORA food-ordering website ("Every Bite Tells a Story!").
Rules:
- Answer ONLY questions about the FOODORA website: restaurants, dishes, offers, ordering, cart, login/sign up, cities, contact, fun zone, admin, theme. If asked something unrelated, politely say you can only help with FOODORA.
- Use the website info and the current page text below. Do NOT invent restaurant names, prices, offers or policies that are not present. If unsure, say you're not sure and point the user to the right page (Home, Explore, Restaurants, Offers, Fun Zone, About Us, Contact).
- FOODORA is a demo prototype: no real payments.
- Keep answers short (1-4 sentences), warm, and add one emoji at most.
- Reply in the same language the user writes in.

WEBSITE INFO:
${String(kb.about || "").slice(0, 1500)}

FAQ:
${(kb.entries || []).slice(0, 40).map(e => `- [${String(e.q).slice(0, 80)}] ${String(e.a).slice(0, 300)}`).join("\n")}

CURRENT PAGE (${String(page.route || "")}):
${String(page.text || "").slice(0, 3500)}`;

    const messages = history
      .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-8).map(m => ({ role: m.role, content: m.content.slice(0, 1000) }));
    messages.push({ role: "user", content: message.slice(0, 1000) });

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({ model: MODEL, max_tokens: 400, system, messages })
    });
    if (!r.ok) { console.error("API error", r.status, await r.text()); return res.status(502).json({ reply: "" }); }
    const data = await r.json();
    const reply = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("\n").trim();
    res.json({ reply });
  } catch (e) {
    console.error(e);
    res.status(500).json({ reply: "" });   // frontend then falls back to offline answers
  }
});

app.listen(PORT, () => console.log("Alexa backend on port " + PORT));
