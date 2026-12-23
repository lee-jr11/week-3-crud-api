# Week 3 & Week 4 Assignment - CRUD Todo API

Express.js CRUD API for managing todos (with CORS enabled and Render deployment support) built for BeTechified Backend Engineering.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project root (optional; defaults to `3002`):
   ```env
   PORT=3002
   ```
3. Run the server:
   ```bash
   npm run dev   # development (nodemon)
   npm start     # production
   ```

## Endpoints

| Method | Path | Body | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | - | Health check route |
| `GET` | `/todos` | - | Fetch all todos |
| `GET` | `/todos/completed` | - | Fetch completed todos (`completed: true`) |
| `GET` | `/todos/active` | - | Bonus: fetch active/incomplete todos (`completed: false`) |
| `GET` | `/todos/:id` | - | Fetch a single todo by ID (`404` if not found) |
| `POST` | `/todos` | `{ "task": "...", "completed": false }` | Create a todo (`task` required, returns `400` if missing/blank) |
| `PATCH` | `/todos/:id` | `{ "task": "...", "completed": true }` | Update a todo (`400` if invalid, `404` if not found) |
| `DELETE` | `/todos/:id` | - | Delete a todo (`204` on success, `404` if not found) |
