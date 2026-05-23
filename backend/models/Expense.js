// backend/models/Expense.js
const mongoose = require('mongoose');

const VALID_CATEGORIES = [
  'food', 'transport', 'shopping', 'health',
  'bills', 'entertainment', 'travel', 'other',
];

const expenseSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0.01, 'Amount must be greater than 0'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: { values: VALID_CATEGORIES, message: '{VALUE} is not a valid category' },
    },
    note: {
      type: String,
      default: '',
      maxlength: [200, 'Note cannot exceed 200 characters'],
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Expense', expenseSchema);
