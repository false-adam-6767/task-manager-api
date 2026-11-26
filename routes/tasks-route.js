const express = require('express');
const tasksRouter = express.Router();

const { getAllTasks, getTask, createTask, updateTask, deleteTask, editTask }
= require('../controllers/tasks-contoller.js');

// Define '/' once and chain methods:
tasksRouter
  .route('/')
  .get(getAllTasks)
  .post(createTask);

// Define '/:id' once and chain methods:
tasksRouter
  .route('/:id')
  .get(getTask)
  .patch(updateTask)
  .delete(deleteTask)
  .put(editTask);

module.exports = tasksRouter;