/* ===== ALEXA – FOODORA AI Chatbot =====
   Works in 2 modes:
   1) AI mode  : set ALEXA_CONFIG.apiUrl to your backend (/chat). Real AI answers.
   2) Offline  : if apiUrl is empty or the server fails, Alexa answers from alexa-knowledge.js
*/
window.ALEXA_CONFIG = window.ALEXA_CONFIG || {
  apiUrl: "",   // e.g. "https://your-alexa-backend.onrender.com/chat"  (leave "" for offline mode)
  name: "Alexa"
};

(function () {
  const KB = window.ALEXA_KB, CFG = window.ALEXA_CONFIG;
  const history = [];

  // ---------- UI ----------
  const fab = document.createElement("button");
  fab.id = "alexa-fab"; fab.title = "Chat with Alexa"; fab.textContent = "🤖";
  const box = document.createElement("div");
  box.id = "alexa-box";
  box.innerHTML = `
    <div class="al-head"><div class="av">🍕</div>
      <div><b>${CFG.name} – FOODORA Assistant</b><small>Ask me anything about the website</small></div>
      <button id="al-close" aria-label="Close">✕</button></div>
    <div class="al-msgs" id="al-msgs"></div>
    <div class="al-chips" id="al-chips"></div>
    <div class="al-in"><input id="al-input" placeholder="Type your question..." autocomplete="off">
      <button id="al-send" aria-label="Send">➤</button></div>`;
  document.body.append(fab, box);

  const msgs = box.querySelector("#al-msgs"), input = box.querySelector("#al-input"),
        chips = box.querySelector("#al-chips");

  function add(text, who, link) {
    const d = document.createElement("div");
    d.className = "al-m " + who; d.textContent = text;
    if (link) {
      const a = document.createElement("a");
      a.className = "al-go"; a.textContent = "Open page →"; a.href = link;
      a.onclick = () => { box.classList.remove("open"); };
      d.appendChild(document.createElement("br")); d.appendChild(a);
    }
    msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d;
  }
  function typing() {
    const d = document.createElement("div");
    d.className = "al-m bot al-typing"; d.innerHTML = "<span></span><span></span><span></span>";
    msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d;
  }
  function showChips() {
    chips.innerHTML = "";
    KB.suggestions.forEach(s => {
      const b = document.createElement("button"); b.textContent = s;
      b.onclick = () => send(s); chips.appendChild(b);
    });
  }

  // ---------- Offline brain (keyword matching) ----------
  function localAnswer(q) {
    const t = " " + q.toLowerCase().replace(/[^a-z0-9 ]/g, " ") + " ";
    let best = null, score = 0;
    KB.entries.forEach(e => {
      let s = 0;
      e.keywords.forEach(k => { if (t.includes(" " + k + " ") || t.includes(k)) s += k.split(" ").length + 1; });
      if (s > score) { score = s; best = e; }
    });
    return best ? { reply: best.answer, link: best.link } : { reply: KB.fallback };
  }

  // ---------- Live page context (so AI knows what's on the site) ----------
  function pageContext() {
    const el = document.querySelector("main") || document.body;
    const clone = el.cloneNode(true);
    clone.querySelectorAll("#alexa-box,#alexa-fab,script,style").forEach(n => n.remove());
    return { route: location.hash || "#/home", text: clone.innerText.replace(/\s+/g, " ").slice(0, 3500) };
  }

  // ---------- AI call ----------
  async function aiAnswer(q) {
    const r = await fetch(CFG.apiUrl, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: q, history: history.slice(-8), page: pageContext(), kb: { about: KB.about, entries: KB.entries.map(e => ({ q: e.keywords.join(", "), a: e.answer })) } })
    });
    if (!r.ok) throw new Error("server " + r.status);
    const data = await r.json();
    if (!data.reply) throw new Error("empty");
    return { reply: data.reply };
  }

  async function send(text) {
    text = (text || input.value).trim(); if (!text) return;
    input.value = ""; add(text, "user");
    const t = typing();
    let res;
    try { res = CFG.apiUrl ? await aiAnswer(text) : localAnswer(text); }
    catch (e) { res = localAnswer(text); }
    await new Promise(r => setTimeout(r, CFG.apiUrl ? 0 : 450));
    t.remove();
    // add an "open page" link if the local KB has a matching route
    if (!res.link) { const l = localAnswer(text); if (l.link && l.reply !== KB.fallback) res.link = l.link; }
    add(res.reply, "bot", res.link);
    history.push({ role: "user", content: text }, { role: "assistant", content: res.reply });
  }

  fab.onclick = () => { box.classList.toggle("open"); if (box.classList.contains("open")) input.focus(); };
  box.querySelector("#al-close").onclick = () => box.classList.remove("open");
  box.querySelector("#al-send").onclick = () => send();
  input.addEventListener("keydown", e => { if (e.key === "Enter") send(); });

  add("Hi! I'm Alexa 🍕 your FOODORA assistant. How can I help you today?", "bot");
  showChips();
})();
