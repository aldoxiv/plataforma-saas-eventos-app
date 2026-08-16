import React, { createContext, useContext, useState, useEffect } from 'react';
import { EventThemeType, ThemeConfig } from '../types';
import { AVAILABLE_THEMES } from '../data/mockData';

interface ThemeContextType {
  currentTheme: EventThemeType;
  themeConfig: ThemeConfig;
  setTheme: (theme: EventThemeType) => void;
  availableThemes: ThemeConfig[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState<EventThemeType>('casamento_elegante');

  const themeConfig = AVAILABLE_THEMES.find(t => t.id === currentTheme) || AVAILABLE_THEMES[0];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-primary', themeConfig.primaryColor);
    root.style.setProperty('--theme-accent', themeConfig.accentColor);
    root.style.setProperty('--theme-secondary', themeConfig.secondaryColor);
    root.style.setProperty('--theme-bg', themeConfig.bgLight);
    root.style.setProperty('--theme-surface', themeConfig.surfaceColor);
    root.style.setProperty('--theme-border', themeConfig.borderColor);
    root.style.setProperty('--theme-text-primary', themeConfig.textPrimary);
    root.style.setProperty('--theme-text-secondary', themeConfig.textSecondary);
    root.style.setProperty('--theme-badge-bg', themeConfig.badgeBg);
    root.style.setProperty('--theme-badge-text', themeConfig.badgeText);
  }, [themeConfig]);

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        themeConfig,
        setTheme: setCurrentTheme,
        availableThemes: AVAILABLE_THEMES
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
