
import React, { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { Settings, AppMode, Theme } from '../types';

interface SettingsContextType {
  settings: Settings;
  setMode: (mode: AppMode) => void;
  setTheme: (theme: Theme) => void;
  toggle24HourFormat: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const defaultSettings: Settings = {
  mode: 'Clock',
  theme: 'Dark',
  show24HourTime: false,
};

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useLocalStorage<Settings>('settings', defaultSettings);

  const setMode = (mode: AppMode) => {
    setSettings(s => ({ ...s, mode }));
  };

  const setTheme = (theme: Theme) => {
    setSettings(s => ({ ...s, theme }));
  };
  
  const toggle24HourFormat = () => {
    setSettings(s => ({ ...s, show24HourTime: !s.show24HourTime }));
  };

  return (
    <SettingsContext.Provider value={{ settings, setMode, setTheme, toggle24HourFormat }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
