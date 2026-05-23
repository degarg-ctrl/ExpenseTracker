// src/store/expenseStore.js
import { create } from 'zustand';
import { expensesAPI } from '../api/client';

export const useExpenseStore = create((set, get) => ({
  expenses: [],
  loading:  false,
  error:    null,

  fetchExpenses: async () => {
    set({ loading: true, error: null });
    try {
      const { data: res } = await expensesAPI.getAll();
      set({ expenses: res.data, loading: false });
    } catch {
      set({ error: 'Could not load expenses. Check your connection.', loading: false });
    }
  },

  addExpense: async (payload) => {
    set({ error: null });
    try {
      const { data: res } = await expensesAPI.create(payload);
      // Prepend so newest appears first without refetch
      set((state) => ({ expenses: [res.data, ...state.expenses] }));
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.error || 'Failed to add expense';
      set({ error: message });
      return { success: false, error: message };
    }
  },

  deleteExpense: async (id) => {
    // Optimistic delete — remove immediately, restore on failure
    const previous = get().expenses;
    set((state) => ({ expenses: state.expenses.filter((e) => e._id !== id) }));
    try {
      await expensesAPI.remove(id);
    } catch {
      set({ expenses: previous, error: 'Failed to delete expense' });
    }
  },

  clearError: () => set({ error: null }),
}));
