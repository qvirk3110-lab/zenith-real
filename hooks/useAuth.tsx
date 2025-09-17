import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isFirstLogin: boolean;
  login: (email: string, pass: string) => boolean;
  signup: (name: string, email: string, pass: string) => boolean;
  logout: () => void;
  updateUser: (updatedData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useLocalStorage<User | null>('user', null);
  const [users, setUsers] = useLocalStorage<any[]>('users_db', []);
  const [isFirstLogin, setIsFirstLogin] = useState(false);

  const login = (email: string, pass: string) => {
    const foundUser = users.find(u => u.email === email && u.password === pass);
    if (foundUser) {
      const { password, ...userToStore } = foundUser;
      setUser(userToStore);
      setIsFirstLogin(false); // Assume not first login for simplicity
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string, pass: string) => {
    const userExists = users.some(u => u.email === email);
    if (userExists) {
      alert("User already exists!");
      return false;
    }
    const newUser = { id: Date.now().toString(), name, email, password: pass };
    setUsers([...users, newUser]);
    const { password, ...userToStore } = newUser;
    setUser(userToStore);
    setIsFirstLogin(true); // This is their first login
    return true;
  };

  const logout = () => {
    setUser(null);
  };
  
  const updateUser = (updatedData: Partial<User>) => {
    if (user) {
        const updatedUser = { ...user, ...updatedData };
        setUser(updatedUser);

        // Also update the user in the main users list
        const updatedUsers = users.map(u => {
            if (u.id === user.id) {
                return { ...u, ...updatedData };
            }
            return u;
        });
        setUsers(updatedUsers);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isFirstLogin, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};