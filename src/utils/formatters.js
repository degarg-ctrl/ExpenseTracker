// src/utils/formatters.js
import { format, startOfMonth, isSameMonth, subMonths } from 'date-fns';

/** Format a number as Indian Rupee string: ₹1,234.50 */
export function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/** Format a date to "23 May 2026" */
export function formatDate(dateStr) {
  return format(new Date(dateStr), 'd MMM yyyy');
}

/** Format a date to "May 2026" */
export function formatMonth(dateStr) {
  return format(new Date(dateStr), 'MMM yyyy');
}

/**
 * Groups expenses by the last N calendar months.
 * Returns array of { month: 'Jan', total: 0 } for Victory Native bar chart.
 */
export function groupByMonth(expenses, monthCount = 6) {
  const now = new Date();
  return Array.from({ length: monthCount }, (_, i) => {
    const monthDate = subMonths(now, monthCount - 1 - i);
    const total = expenses
      .filter((e) => isSameMonth(new Date(e.date), monthDate))
      .reduce((sum, e) => sum + e.amount, 0);
    return {
      month: format(monthDate, 'MMM'),
      total: Math.round(total * 100) / 100,
    };
  });
}

/** Returns the start of the current month as a Date */
export function currentMonthStart() {
  return startOfMonth(new Date());
}

/** Filters expenses to only those in the current calendar month */
export function filterThisMonth(expenses) {
  return expenses.filter((e) => isSameMonth(new Date(e.date), new Date()));
}

/** Filters expenses to only those created today */
export function filterToday(expenses) {
  const today = format(new Date(), 'yyyy-MM-dd');
  return expenses.filter((e) => format(new Date(e.date), 'yyyy-MM-dd') === today);
}

/** Returns the category id with the highest total spend from a list of expenses */
export function topCategory(expenses) {
  const totals = {};
  expenses.forEach((e) => {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  });
  return Object.entries(totals).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
}
