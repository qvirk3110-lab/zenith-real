import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useSettings } from '../hooks/useSettings';
import { useGamification } from '../hooks/useGamification';
import { AppMode, Theme } from '../types';

interface SettingsPageProps {
  onBack: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ onBack }) => {
  const { user, updateUser } = useAuth();
  const { settings, setMode, setTheme, toggle24HourFormat } = useSettings();
  const { level, xp, streak, xpForNextLevel } = useGamification();

  const [name, setName] = useState(user?.name || '');
  
  useEffect(() => {
    setName(user?.name || '');
  }, [user]);

  const handleNameSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (user && name.trim() !== '') {
      updateUser({ name });
      alert('Name updated!');
    }
  };
  
  const handleThemeChange = (selectedTheme: Theme) => {
      setTheme(selectedTheme);
  }

  const Section: React.FC<{title: string, children: React.ReactNode}> = ({title, children}) => (
    <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h3 className="text-xl font-semibold mb-4 text-white">{title}</h3>
        {children}
    </div>
  );

  const xpProgress = (xp / xpForNextLevel) * 100;

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex items-center mb-8">
        <button onClick={onBack} className="mr-4 p-2 rounded-full hover:bg-gray-700 lg:hidden">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        </button>
        <h1 className="text-3xl font-bold">Settings</h1>
      </div>
      
      <div className="space-y-8">
        <Section title="Profile">
          <form onSubmit={handleNameSave} className="flex items-end gap-4">
            <div className="flex-grow">
              <label htmlFor="name" className="block text-sm font-medium text-gray-300">Display Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full px-3 py-2 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button type="submit" className="px-4 py-2 font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors">Save</button>
          </form>
        </Section>
        
        <Section title="Statistics">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="bg-gray-900/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-400">Level</p>
                    <p className="text-3xl font-bold text-indigo-400">{level}</p>
                </div>
                 <div className="bg-gray-900/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-400">Daily Streak</p>
                    <p className="text-3xl font-bold text-yellow-400">{streak} 🔥</p>
                </div>
                 <div className="bg-gray-900/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-400">Total XP</p>
                    <p className="text-3xl font-bold text-green-400">{xp}</p>
                </div>
            </div>
             <div className="mt-4">
                <div className="flex justify-between text-sm text-gray-300 mb-1">
                    <span>XP Progress</span>
                    <span>{xp} / {xpForNextLevel}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2.5">
                    <div className="bg-indigo-500 h-2.5 rounded-full" style={{width: `${xpProgress}%`}}></div>
                </div>
            </div>
        </Section>

        <Section title="Task Management">
            <label className="block text-sm font-medium text-gray-300 mb-2">Scheduling Mode</label>
            <div className="flex gap-2 bg-gray-900 rounded-lg p-1">
                <button onClick={() => setMode('Clock')} className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${settings.mode === 'Clock' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}>Clock Time</button>
                <button onClick={() => setMode('Duration')} className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${settings.mode === 'Duration' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}>Duration</button>
            </div>
             <p className="text-xs text-gray-400 mt-2">
                {settings.mode === 'Clock' ? 'Manually schedule tasks with specific start and end times.' : 'Define tasks by how long they take and let the app schedule them.'}
            </p>
        </Section>

        <Section title="Appearance">
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Theme</label>
                    <div className="grid grid-cols-3 gap-4">
                        {(['Dark', 'Light', 'Gradient'] as Theme[]).map(theme => (
                            <button key={theme} onClick={() => handleThemeChange(theme)} className={`p-4 rounded-lg text-center border-2 ${settings.theme === theme ? 'border-indigo-500' : 'border-gray-600 hover:border-gray-500'}`}>
                                {theme}
                            </button>
                        ))}
                    </div>
                </div>
                 <div>
                    <label className="flex justify-between items-center cursor-pointer">
                        <span className="text-sm font-medium text-gray-300">Use 24-Hour Time Format</span>
                        <div className="relative">
                            <input type="checkbox" checked={settings.show24HourTime} onChange={toggle24HourFormat} className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-4 peer-focus:ring-indigo-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                        </div>
                    </label>
                </div>
            </div>
        </Section>
      </div>
    </div>
  );
};

export default SettingsPage;