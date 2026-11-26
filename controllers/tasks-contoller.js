const Task = require('../models/tasks-model');
const { NotFoundError } = require('../errors/custom-error.js');

const getAllTasks = async (req, res) => {
    const tasks = await Task.find({});
    res.status(200).json({ tasks });
};

const getTask = async (req, res) => {
    const task = await Task.findById(req.params.id);
    if (!task) {
        throw new NotFoundError(`No task with id: ${req.params.id}`);
    }
    res.status(200).json({ task });
};

const createTask = async (req, res) => {
    const task = await Task.create(req.body);
    res.status(201).json({ task });
};

const updateTask = async (req, res) => {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    });

    if (!task) {
        throw new NotFoundError(`No task with id: ${req.params.id}`);
    }
    res.status(200).json({ task });
};

const deleteTask = async (req, res) => {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
        throw new NotFoundError(`No task with id: ${req.params.id}`);
    }
    res.status(200).json({ msg: 'Task deleted successfully' });
};

const editTask = async (req, res) => {
    const task = await Task.findByIdAndReplace(req.params.id, req.body, {
        new: true,
        runValidators: true,
    });

    if (!task) {
        throw new NotFoundError(`No task with id: ${req.params.id}`);
    }
    res.status(200).json({ task });
};

module.exports = {
    getAllTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask,
    editTask,
};