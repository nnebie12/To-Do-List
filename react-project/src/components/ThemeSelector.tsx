import React from 'react';
import type { ThemeType, Theme } from '../types/todoTypes';

interface Props {
  theme: ThemeType;
  setTheme: (t: ThemeType) => void;
  themes: Record<ThemeType, Theme>;
  currentTheme: Theme;
}

const ThemeSelector: React.FC<Props> = ({ theme, setTheme, themes, currentTheme }) => (
  <div className="theme-selector">
    {(Object.entries(themes) as [ThemeType, Theme][]).map(([key, t]) => (
      <button
        key={key}
        onClick={() => setTheme(key)}
        className={`theme-btn ${
          theme === key ? `${currentTheme.accent} text-white` : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        {t.name}
      </button>
    ))}
  </div>
);

export default ThemeSelector;
