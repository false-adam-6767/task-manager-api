# Task Manager API

A RESTful backend service for managing tasks, built with Node.js, Express, and MongoDB. Developed to establish solid backend engineering fundamentals—focusing on clean MVC architecture, schema validation, and centralized error handling.

## Features

- Full CRUD REST endpoints for task management
- Modular separation of routes, controllers, data models, and middleware
- Centralized error-handling pipeline with uniform JSON responses
- Mongoose schema validation and automatic document timestamps

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express 5
- **Database:** MongoDB & Mongoose
- **Environment Config:** dotenv

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster or local MongoDB instance

## Installation & Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/task-manager-api.git
   cd task-manager-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Copy `.env.example` to `.env` and add your MongoDB connection string:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   ```

4. **Start the server**
   ```bash
   node app.js
   ```
   The API will start on `http://localhost:3000`.

## Project Structure

```text
├── controllers/      # Request handling and business logic
├── db/               # Database connection setup
├── errors/           # Custom error classes and error normalization
├── middleware/       # 404 and centralized error-handling middleware
├── models/           # Mongoose schemas and models
├── routes/           # API route definitions
├── .env.example      # Environment variable template
└── app.js            # Application entry point
```

## API Endpoints & Usage

Base URL: `http://localhost:3000/api/v1/tasks`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Retrieve all tasks |
| `POST` | `/` | Create a new task |
| `GET` | `/:id` | Retrieve a single task |
| `PATCH` | `/:id` | Partially update a task |
| `PUT` | `/:id` | Replace an entire task |
| `DELETE` | `/:id` | Delete a task |

### Example Request (`POST /api/v1/tasks`)

Send a JSON body in Postman or any HTTP client:

```json
{
  "name": "Complete backend API",
  "completed": false
}
```

### Error Response Format

All `400`, `404`, and `500` errors return a uniform JSON structure:

```json
{
  "msg": "No task with id: 664f1a2b3c4d5e6f7a8b9c0d"
}
```