import { useState, useEffect } from 'react';

/**
* هوک برای ذخیره و بازیابی داده در localStorage
* @param {string} key - کلید ذخیره‌سازی
* @param {any} initialValue - مقدار اولیه
* @returns {[any, Function]} - مقدار و تابع setter
*/
export const useLocalStorage = (key, initialValue) => {
  // خواندن مقدار ذخیره‌شده یا مقدار اولیه
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      if (item) {
        return JSON.parse(item);
      }
      return typeof initialValue === 'function' ? initialValue() : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return typeof initialValue === 'function' ? initialValue() : initialValue;
    }
  });

  // ذخیره در localStorage هنگام تغییر
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  // حذف کلید از localStorage
  const remove = () => {
    try {
      localStorage.removeItem(key);
      setStoredValue(null);
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setStoredValue, remove];
};

export default useLocalStorage;