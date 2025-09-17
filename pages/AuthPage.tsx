
import React, { useState } from 'react';
import Login from '../components/auth/Login';
import SignUp from '../components/auth/SignUp';

const AuthPage: React.FC = () => {
  const [isLoginView, setIsLoginView] = useState(true);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-gray-800 rounded-2xl shadow-lg border border-gray-700">
        <div className="text-center">
            <h1 className="text-4xl font-bold text-white">Zenith</h1>
            <p className="text-gray-400">Your personal task manager</p>
        </div>
        
        {isLoginView ? (
          <Login onSwitch={() => setIsLoginView(false)} />
        ) : (
          <SignUp onSwitch={() => setIsLoginView(true)} />
        )}
      </div>
    </div>
  );
};

export default AuthPage;
