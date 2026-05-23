// backend/routes/expenses.js
const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const { validateExpense } = require('../utils/validateExpense');

// GET /api/expenses
// Returns all expenses sorted by date descending
router.get('/', async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1, createdAt: -1 });
    res.json({ data: expenses, error: null });
  } catch (err) {
    res.status(500).json({ data: null, error: 'Failed to fetch expenses' });
  }
});

// POST /api/expenses
// Creates a new expense. Body: { amount, category, note?, date? }
router.post('/', async (req, res) => {
  const { amount, category, note, date } = req.body;

  const validation = validateExpense({ amount, category, note, date });
  if (!validation.valid) {
    return res.status(400).json({ data: null, error: validation.message });
  }

  try {
    const expense = await Expense.create({
      amount: parseFloat(amount),
      category,
      note: note?.trim() || '',
      date: date ? new Date(date) : new Date(),
    });
    res.status(201).json({ data: expense, error: null });
  } catch (err) {
    res.status(500).json({ data: null, error: 'Failed to create expense' });
  }
});

// DELETE /api/expenses/:id
// Permanently deletes one expense by MongoDB _id
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Expense.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ data: null, error: 'Expense not found' });
    }
    res.json({ data: { id: req.params.id }, error: null });
  } catch (err) {
    // Malformed ObjectId hits this path
    res.status(400).json({ data: null, error: 'Invalid expense ID' });
  }
});

module.exports = router;
