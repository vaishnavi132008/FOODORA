import os
from typing import List, Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI
from pydantic import BaseModel, Field


app = FastAPI(
    title="FOODORA AI Chatbot",
    description="A simple AI assistant for the FOODORA food-ordering demo.",
    version="1.0.0",
)

# Demo CORS setup. For deployment, set FRONTEND_ORIGINS to your GitHub Pages origin.
origins_setting = os.getenv("FRONTEND_ORIGINS", "*")
allowed_origins = ["*"] if origins_setting == "*" else [
    origin.strip() for origin in origins_setting.split(",") if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

API_KEY = os.getenv("OPENAI_API_KEY")
MODEL = os.getenv("OPENAI_MODEL", "gpt-4.1-mini")

SYSTEM_INSTRUCTIONS = """
You are FOODORA Assistant, a friendly helper inside a student food-ordering demo website.
Help users understand menu items, food categories, ordering steps, cart and bill questions.
Keep answers short, clear, and friendly.
You do not have access to live restaurant menus, user accounts, payments, order databases,
or delivery tracking. Never claim that an order was placed, paid, prepared, or delivered.
If asked about a specific restaurant/menu item and no details are provided, ask the user
to share the menu details. Do not invent prices, availability, restaurant details, or order status.
Do not ask users to share passwords, payment PINs, OTPs, or full card details.
"""

class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=4000)

class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=4000)
    history: List[ChatMessage] = Field(default_factory=list, max_length=20)

@app.get("/")
def home():
    return {
        "message": "Welcome to FOODORA AI Chatbot API",
        "chat_endpoint": "/api/chat",
        "docs": "/docs",
    }

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/api/chat")
def chat(request: ChatRequest):
    if not API_KEY:
        raise HTTPException(
            status_code=503,
            detail="AI is not configured. Add OPENAI_API_KEY in the hosting service environment variables."
        )

    try:
        client = OpenAI(api_key=API_KEY)

        input_messages = [
            {"role": "system", "content": SYSTEM_INSTRUCTIONS}
        ]

        # Keep only the most recent messages to limit request size.
        for item in request.history[-10:]:
            input_messages.append({
                "role": item.role,
                "content": item.content
            })

        input_messages.append({
            "role": "user",
            "content": request.message
        })

        response = client.responses.create(
            model=MODEL,
            input=input_messages,
        )

        answer = response.output_text.strip()
        if not answer:
            answer = "Sorry, I couldn't prepare an answer. Please try again."

        return {"reply": answer}

    except Exception as exc:
        # Avoid returning internal exception details or secrets to the browser.
        print(f"FOODORA chatbot error: {type(exc).__name__}: {exc}")
        raise HTTPException(
            status_code=502,
            detail="The AI service could not respond right now. Please try again."
        )
