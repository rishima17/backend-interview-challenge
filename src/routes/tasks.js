const express = require('express');
const { TaskService } = require('../services/taskService.js');

const router = express.Router();

// GET all tasks
router.get('/', async (req, res, next) => {
  try {
    const tasks = await TaskService.getAllTasks();
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

// GET task by ID
router.get('/:id', async (req, res, next) => {
  try {
    const task = await TaskService.getTaskById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

// POST create task
router.post('/', async (req, res, next) => {
  try {
    const task = await TaskService.createTask(req.body);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

// PUT update task
router.put('/:id', async (req, res, next) => {
  try {
    const updated = await TaskService.updateTask(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Task not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE soft delete
router.delete('/:id', async (req, res, next) => {
  try {
    const success = await TaskService.deleteTask(req.params.id);
    if (!success) return res.status(404).json({ error: 'Task not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
