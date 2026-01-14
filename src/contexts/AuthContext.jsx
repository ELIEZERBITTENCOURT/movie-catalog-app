import React, { createContext, useContext, useState, useEffect } from 'react';
import { storageService } from '../services/storageService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([
    { id: 1, name: 'Admin', email: 'admin@movie.com', password: 'admin123', role: 'ADMIN' }
  ]);

  useEffect(() => {
    const savedUsers = storageService.getUsers();
    if (savedUsers.length > 0) {
      setUsers(savedUsers);
    }
  }, []);

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return { success: true };
    }
    return { success: false, error: 'Credenciais inválidas' };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const addUser = (userData) => {
    const newUser = {
      id: Date.now(),
      ...userData
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    storageService.saveUsers(updatedUsers);
    return { success: true, user: newUser };
  };

  const deleteUser = (userId) => {
    if (userId === currentUser?.id) {
      return { success: false, error: 'Você não pode excluir seu próprio usuário' };
    }
    const updatedUsers = users.filter(u => u.id !== userId);
    setUsers(updatedUsers);
    storageService.saveUsers(updatedUsers);
    return { success: true };
  };

  const updateUser = (userId, userData) => {
    const updatedUsers = users.map(u => 
      u.id === userId ? { ...u, ...userData } : u
    );
    setUsers(updatedUsers);
    storageService.saveUsers(updatedUsers);
    return { success: true };
  };

  const value = {
    currentUser,
    users,
    login,
    logout,
    addUser,
    deleteUser,
    updateUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};