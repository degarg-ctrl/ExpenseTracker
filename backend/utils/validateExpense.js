// backend/utils/validateExpense.js

const VALID_CATEGORIES = [
  'food', 'transport', 'shopping', 'health',
  'bills', 'entertainment', 'travel', 'other',
];

/**
 * Validates expense input from request body.
 * Returns { valid: true } or { valid: false, message: string }
 */
function validateExpense({ amount, category, note, date }) {
  if (amount === undefined || amount === null) {
    return { valid: false, message: 'Amount is required' };
  }
  const parsedAmount = parseFloat(amount);
  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    return { valid: false, message: 'Amount must be a positive number' };
  }
  if (Math.round(parsedAmount * 100) / 100 !== parsedAmount) {
    return { valid: false, message: 'Amount can have at most 2 decimal places' };
  }
  if (!category) {
    return { valid: false, message: 'Category is required' };
  }
  if (!VALID_CATEGORIES.includes(category)) {
    return { valid: false, message: `Category must be one of: ${VALID_CATEGORIES.join(', ')}` };
  }
  if (note && note.length > 200) {
    return { valid: false, message: 'Note cannot exceed 200 characters' };
  }
  if (date && isNaN(Date.parse(date))) {
    return { valid: false, message: 'Invalid date format' };
  }
  return { valid: true };
}

module.exports = { validateExpense };
