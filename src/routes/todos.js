const express = require('express');
const Todo = require('../models/Todo');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Todo text is required' });
    }
    const todo = new Todo({ text: text.trim() });
    const saved = await todo.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const { completed, text } = req.body;
    const updates = {};

    if (typeof completed === 'boolean') {
      updates.completed = completed;
    }
    if (typeof text === 'string') {
      if (!text.trim()) {
        return res.status(400).json({ error: 'Todo text is required' });
      }
      updates.text = text.trim();
    }

    const updated = await Todo.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.delete('/', async (req, res, next) => {
  try {
    await Todo.deleteMany({});
    res.json({ message: 'All todos deleted' });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await Todo.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.json({ message: 'Todo deleted' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
