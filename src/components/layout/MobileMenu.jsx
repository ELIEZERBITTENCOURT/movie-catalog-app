import React from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export const MobileMenu = ({ isOpen, onClose, currentView, setCurrentView }) => {
  const { currentUser, logout } = useAuth();

  const handleNavigation = (view) => {
    setCurrentView(view);
    onClose();
  };

  const handleLogout = () => {
    logout();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="md:hidden mt-4 space-y-2 border-t border-purple-400 pt-4">
      <button 
        onClick={() => handleNavigation('movies')} 
        className="block w-full text-left py-2 hover:text-purple-200"
      >
        Filmes
      </button>
      
      {currentUser?.role === 'ADMIN' && (
        <>
          <button 
            onClick={() => handleNavigation('addMovie')} 
            className="block w-full text-left py-2 hover:text-purple-200"
          >
            Adicionar Filme
          </button>
          <button 
            onClick={() => handleNavigation('users')} 
            className="block w-full text-left py-2 hover:text-purple-200"
          >
            Usuários
          </button>
          <button 
            onClick={() => handleNavigation('settings')} 
            className="block w-full text-left py-2 hover:text-purple-200"
          >
            Configurações
          </button>
        </>
      )}
      
      <div className="border-t border-purple-400 pt-2 mt-2">
        <div className="text-sm text-purple-200 py-2">
          {currentUser?.name} ({currentUser?.role})
        </div>
        <button 
          onClick={handleLogout} 
          className="block w-full text-left py-2 hover:text-purple-200"
        >
          Sair
        </button>
      </div>
    </div>
  );
};