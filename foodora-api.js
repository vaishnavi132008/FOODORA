/*
  Optional frontend helper for connecting your existing FOODORA website
  to the deployed FastAPI backend.

  1. Replace API_BASE_URL with your actual deployed backend URL.
  2. Add this script to index.html before your existing script.js:
       <script src="foodora-api.js"></script>
  3. Use the functions below from your existing JavaScript.

  This file does not replace your current script.js or change your design.
*/

const API_BASE_URL = "https://YOUR-FOODORA-API.onrender.com";

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.detail || "API request failed");
  }

  return data;
}

// CREATE
async function createFood(food) {
  return apiRequest("/api/foods", {
    method: "POST",
    body: JSON.stringify(food)
  });
}

// READ ALL
async function getFoods() {
  return apiRequest("/api/foods");
}

// READ ONE
async function getFood(foodId) {
  return apiRequest(`/api/foods/${foodId}`);
}

// UPDATE
async function updateFood(foodId, food) {
  return apiRequest(`/api/foods/${foodId}`, {
    method: "PUT",
    body: JSON.stringify(food)
  });
}

// DELETE
async function deleteFood(foodId) {
  return apiRequest(`/api/foods/${foodId}`, {
    method: "DELETE"
  });
}

/*
Example:
createFood({
  name: "Chicken Burger",
  category: "Burger",
  price: 150,
  description: "Tasty chicken burger",
  image_url: "",
  available: true
}).then(console.log).catch(console.error);

getFoods().then(console.log).catch(console.error);
*/
