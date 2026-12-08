import os
import sqlite3
from contextlib import contextmanager
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# Local development uses foodora.db beside this file.
# For hosting, set DATABASE_PATH to a persistent disk path if available.
DB_PATH = os.getenv("DATABASE_PATH", str(Path(__file__).with_name("foodora.db")))

app = FastAPI(
    title="FOODORA API",
    description="Food management API with Create, Read, Update and Delete operations.",
    version="1.0.0",
)

# For a public demo this allows the GitHub Pages frontend to call the API.
# Before production, set FRONTEND_ORIGINS to your exact website origin(s),
# separated by commas, for example: https://yourname.github.io
origins_env = os.getenv("FRONTEND_ORIGINS", "*")
allowed_origins = ["*"] if origins_env == "*" else [
    origin.strip() for origin in origins_env.split(",") if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@contextmanager
def database():
    # Ensure the parent directory exists (important for mounted hosting disks).
    Path(DB_PATH).parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    try:
        yield connection
    finally:
        connection.close()


def initialize_database():
    with database() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS foods (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                category TEXT NOT NULL,
                price REAL NOT NULL CHECK(price > 0),
                description TEXT NOT NULL DEFAULT '',
                image_url TEXT NOT NULL DEFAULT '',
                available INTEGER NOT NULL DEFAULT 1
            )
            """
        )
        conn.commit()


@app.on_event("startup")
def on_startup():
    initialize_database()


class FoodCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    category: str = Field(min_length=1, max_length=60)
    price: float = Field(gt=0)
    description: str = Field(default="", max_length=500)
    image_url: str = Field(default="", max_length=1000)
    available: bool = True


class FoodUpdate(FoodCreate):
    pass


def food_to_dict(row):
    item = dict(row)
    item["available"] = bool(item["available"])
    return item


@app.get("/")
def root():
    return {
        "message": "Welcome to FOODORA API",
        "docs": "/docs",
        "foods_endpoint": "/api/foods",
    }


@app.get("/health")
def health():
    return {"status": "ok"}


# CREATE: add a new food item
@app.post("/api/foods", status_code=status.HTTP_201_CREATED)
def create_food(food: FoodCreate):
    with database() as conn:
        cursor = conn.execute(
            """
            INSERT INTO foods
                (name, category, price, description, image_url, available)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                food.name.strip(),
                food.category.strip(),
                food.price,
                food.description,
                food.image_url,
                int(food.available),
            ),
        )
        conn.commit()
        new_id = cursor.lastrowid

    return {"message": "Food created successfully", "id": new_id}


# READ: list all food items
@app.get("/api/foods")
def get_foods(category: Optional[str] = None, search: Optional[str] = None):
    query = "SELECT * FROM foods WHERE 1=1"
    values = []

    if category:
        query += " AND category = ?"
        values.append(category)

    if search:
        query += " AND (name LIKE ? OR description LIKE ?)"
        search_value = f"%{search}%"
        values.extend([search_value, search_value])

    query += " ORDER BY id DESC"

    with database() as conn:
        rows = conn.execute(query, values).fetchall()

    return [food_to_dict(row) for row in rows]


# READ: get one food item by ID
@app.get("/api/foods/{food_id}")
def get_food(food_id: int):
    with database() as conn:
        row = conn.execute(
            "SELECT * FROM foods WHERE id = ?", (food_id,)
        ).fetchone()

    if row is None:
        raise HTTPException(status_code=404, detail="Food not found")

    return food_to_dict(row)


# UPDATE: replace the details of a food item
@app.put("/api/foods/{food_id}")
def update_food(food_id: int, food: FoodUpdate):
    with database() as conn:
        cursor = conn.execute(
            """
            UPDATE foods
            SET name = ?, category = ?, price = ?, description = ?,
                image_url = ?, available = ?
            WHERE id = ?
            """,
            (
                food.name.strip(),
                food.category.strip(),
                food.price,
                food.description,
                food.image_url,
                int(food.available),
                food_id,
            ),
        )
        conn.commit()

    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="Food not found")

    return {"message": "Food updated successfully", "id": food_id}


# DELETE: remove a food item
@app.delete("/api/foods/{food_id}")
def delete_food(food_id: int):
    with database() as conn:
        cursor = conn.execute(
            "DELETE FROM foods WHERE id = ?", (food_id,)
        )
        conn.commit()

    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="Food not found")

    return {"message": "Food deleted successfully", "id": food_id}
