# Todo App

A simple full-stack Todo application with:

- Express backend
- MongoDB database using Mongoose
- Vanilla HTML/CSS/JavaScript frontend
- REST API endpoints for listing, creating, toggling, and deleting todos

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project root with:
   ```env
   MONGODB_URI=mongodb://localhost:27017/todoapp
   PORT=5000
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5000` in your browser.

## API Endpoints

- `GET /api/todos` - list todos
- `POST /api/todos` - create todo
- `PUT /api/todos/:id` - update todo completed state
- `DELETE /api/todos/:id` - delete todo

## Notes

- Ensure MongoDB is running locally or update `MONGODB_URI` to your Atlas connection string.
- The frontend is served from `public/index.html`.
