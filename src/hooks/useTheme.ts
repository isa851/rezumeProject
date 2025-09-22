import { useState, useEffect, createContext, useContext } from 'react';
import { ThemeContextType } from '../types';

// Контекст для темы
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Хук для работы с темой
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Хук для создания провайдера темы
export const useThemeProvider = () => {
  const [isDark, setIsDark] = useState(() => {
    // Проверяем localStorage или системные предпочтения
    const saved = localStorage.getItem('theme');
    if (saved) {
      return saved === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    // Сохраняем тему в localStorage
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Применяем класс к документу
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return {
    isDark,
    toggleTheme,
  };
};

export { ThemeContext };