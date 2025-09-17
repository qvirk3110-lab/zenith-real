import React from 'react';
import { useAuth } from '../../hooks/useAuth';

interface HeaderProps {
    onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 sticky top-0 z-10 flex-shrink-0">
      <div className="flex justify-between items-center">
        {/* Left side: Menu for mobile, Logo for desktop */}
        <div className="flex items-center gap-3">
             <button onClick={onMenuClick} className="lg:hidden p-2 -ml-2 text-gray-400 hover:text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
            <div className="hidden lg:flex items-center gap-3">
                 <svg className="w-8 h-8 text-indigo-400" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 20L3 17V4L9 7M9 20V7M9 20L15 17M9 7L15 4V17L9 20M15 17V4M15 17L21 20V7L15 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <h1 className="text-2xl font-bold text-white tracking-tight">Zenith</h1>
            </div>
        </div>
       
        {/* Right side: User info and logout */}
        <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
                <p className="font-semibold text-white">{user?.name}</p>
                <p className="text-xs text-gray-400">{user?.email}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center font-bold text-white flex-shrink-0">
                {user?.name?.charAt(0).toUpperCase()}
            </div>
            <button
                onClick={logout}
                title="Logout"
                className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            </button>
        </div>
      </div>
    </header>
  );
};

export default Header;