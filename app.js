require('dotenv').config();

const express = require('express');
const connectDB = require('./db/db.js');
const tasksRouter = require('./routes/tasks-route.js');
const notFound = require('./middleware/not-found.js');
const errorHandler = require('./middleware/error-handler.js');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/v1/tasks', tasksRouter);
app.use(notFound);
app.use(errorHandler);

async function startServer() {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Task Manager API is running on http://localhost:${PORT}`);
    });
}

startServer();