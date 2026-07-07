import { useState, useEffect, useCallback } from 'react';
import { Security } from '../lib/security';

/**
 * A custom hook to safely load, save, and sync encrypted/plain values in local storage
 */
export function useLocalStorage<T>(key: string, initialValue: T, encrypt = false): [T, (value: T | ((val: T) => T)) => void] {
  // Read state safely
  const readValue = useCallback((): T => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      if (!item) return initialValue;

      if (encrypt) {
        const decrypted = Security.decryptData(item);
        return decrypted !== null ? decrypted : initialValue;
      }

      return JSON.parse(item);
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  }, [key, initialValue, encrypt]);

  const [storedValue, setStoredValue] = useState<T>(readValue);

  // Return a memoized setter function
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Save state
      setStoredValue(valueToStore);

      // Save to local storage
      if (typeof window !== 'undefined') {
        const dataToSave = encrypt 
          ? Security.encryptData(valueToStore) 
          : JSON.stringify(valueToStore);
        
        window.localStorage.setItem(key, dataToSave);
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue, encrypt]);

  // Sync state if key changes
  useEffect(() => {
    setStoredValue(readValue());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return [storedValue, setValue];
}
