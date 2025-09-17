import React, { useState, createContext, useContext, useEffect } from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { SettingsProvider, useSettings } from './hooks/useSettings';
import { TasksProvider } from './hooks/useTasks';
import { GamificationProvider } from './hooks/useGamification'; // Import GamificationProvider
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import ModeSelectionModal from './components/settings/ModeSelectionModal';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <SettingsProvider>
        <GamificationProvider>
          <TasksProvider>
            <Main />
          </TasksProvider>
        </GamificationProvider>
      </SettingsProvider>
    </AuthProvider>
  );
};

const Main: React.FC = () => {
  const { user, isFirstLogin } = useAuth();
  const { settings, setMode } = useSettings();
  const [isModeModalOpen, setModeModalOpen] = useState(false);

  useEffect(() => {
    if (user && isFirstLogin) {
      setModeModalOpen(true);
    }
  }, [user, isFirstLogin]);
  
  useEffect(() => {
    // Apply theme to root element
    document.documentElement.setAttribute('data-theme', settings.theme);
    // Here you would apply the actual CSS variables based on the theme
    // For simplicity, we assume Tailwind handles this or CSS is pre-defined
  }, [settings.theme]);


  const handleModeSelect = (mode: 'Clock' | 'Duration') => {
    setMode(mode);
    setModeModalOpen(false);
    // In a real app, you'd also mark `isFirstLogin` as false after this
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {user ? (
        <>
          <ModeSelectionModal 
            isOpen={isModeModalOpen} 
            onClose={() => setModeModalOpen(false)} 
            onSelect={handleModeSelect} 
          />
          <Dashboard />
        </>
      ) : (
        <AuthPage />
      )}
    </div>
  );
};

export default App;