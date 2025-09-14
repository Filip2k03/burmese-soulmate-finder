
import type { CompatibilityResult } from '../types';

const HISTORY_KEY = 'burmeseSoulmateHistory';

export const getHistory = (): CompatibilityResult[] => {
  try {
    const historyJson = localStorage.getItem(HISTORY_KEY);
    return historyJson ? JSON.parse(historyJson) : [];
  } catch (error) {
    console.error("Error retrieving history from localStorage:", error);
    return [];
  }
};

export const saveResult = (result: CompatibilityResult): void => {
  try {
    const history = getHistory();
    const newHistory = [result, ...history].slice(0, 10); // Keep latest 10 results
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  } catch (error) {
    console.error("Error saving result to localStorage:", error);
  }
};
