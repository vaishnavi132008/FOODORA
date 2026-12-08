/*
  FOODORA AI chatbot frontend helper.

  1. Deploy this folder as a separate backend service.
  2. Replace API_BASE_URL with the deployed backend URL.
  3. Add this file to index.html before your existing script.js:
       <script src="foodora-chat.js"></script>
  4. Call sendFoodoraChat("Hello") from your chat UI.

  This helper does not create the chat window or change your existing design.
  Connect it to the input/send button you already have, or ask for a UI integration
  after sharing your current script.js.
*/

const FOODORA_CHAT_API_URL = "https://YOUR-FOODORA-AI.onrender.com";
const foodoraChatHistory = [];

async function sendFoodoraChat(message) {
  const cleanMessage = String(message || "").trim();

  if (!cleanMessage) {
    throw new Error("Please enter a message.");
  }

  const response = await fetch(`${FOODORA_CHAT_API_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message: cleanMessage,
      history: foodoraChatHistory.slice(-10)
    })
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.detail || "Chatbot request failed.");
  }

  foodoraChatHistory.push(
    { role: "user", content: cleanMessage },
    { role: "assistant", content: data.reply }
  );

  return data.reply;
}

/*
Example usage from your existing JavaScript:

sendFoodoraChat("What food can I order?")
  .then(reply => console.log("FOODORA AI:", reply))
  .catch(error => console.error(error.message));

IMPORTANT:
Never put your OpenAI API key in this JavaScript file or in GitHub.
The key must be added only as a private environment variable in Render.
*/
