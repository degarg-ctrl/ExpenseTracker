// src/hooks/useOfflineSync.js
import { useEffect, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useExpenseStore } from '../store/expenseStore';
import { expensesAPI } from '../api/client';

const QUEUE_KEY = '@spendsense_offline_queue';

async function readQueue() {
  try {
    const raw = await AsyncStorage.getItem(QUEUE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

async function writeQueue(queue) {
  await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
}

export async function enqueueOffline(payload) {
  const queue = await readQueue();
  queue.push({ ...payload, _queuedAt: Date.now() });
  await writeQueue(queue);
}

export function useOfflineSync() {
  const fetchExpenses = useExpenseStore((s) => s.fetchExpenses);
  const flushing = useRef(false);

  useEffect(() => {
    async function flushQueue() {
      if (flushing.current) return;
      flushing.current = true;
      try {
        const queue = await readQueue();
        if (queue.length === 0) return;

        const failed = [];
        for (const item of queue) {
          try {
            const { _queuedAt, ...payload } = item;
            await expensesAPI.create(payload);
          } catch {
            failed.push(item);
          }
        }

        await writeQueue(failed);
        if (failed.length < queue.length) {
          // At least one item synced — refresh store from server
          await fetchExpenses();
        }
      } finally {
        flushing.current = false;
      }
    }

    flushQueue();
  }, [fetchExpenses]);
}
