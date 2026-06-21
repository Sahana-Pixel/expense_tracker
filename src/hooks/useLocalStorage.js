import { useState, useEffect } from 'react';

/**
 * Custom hook to manage state synced with localStorage.
 * 
 * @param {string} key - The localStorage key.
 * @param {any} initialValue - The fallback value if key doesn't exist.
 * @returns {[any, Function]} - The state and setter function.
 */
export function useLocalStorage(key, initialValue) {
  // Retrieve stored value or use initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Keep localStorage synced when state changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
