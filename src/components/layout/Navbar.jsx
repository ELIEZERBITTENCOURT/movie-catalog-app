import React from 'react';
import { Film, LogOut, Menu } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export const Navbar = ({ currentView, setCurrentView, onToggleMenu }) => {
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="bg-purple-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo e Título */}
          <div className="flex items-center" style={{ minWidth: '200px' }}>
            <Film className="w-8 h-8 mr-3" />
            <h1 className="text-2xl font-bold">MovieCatalog</h1>
          </div>

          {/* Menu Desktop - Centralizado */}
          <div className="hidden md:flex items-center" style={{ gap: '2rem' }}>
            <button 
              onClick={() => setCurrentView('movies')} 
              className={`hover:text-purple-200 transition whitespace-nowrap ${
                currentView === 'movies' ? 'font-bold underline' : ''
              }`}
            >
              Filmes
            </button>
            
            {currentUser?.role === 'ADMIN' && (
              <>
                <button 
                  onClick={() => setCurrentView('addMovie')} 
                  className={`hover:text-purple-200 transition whitespace-nowrap ${
                    currentView === 'addMovie' ? 'font-bold underline' : ''
                  }`}
                >
                  Adicionar Filme
                </button>
                <button 
                  onClick={() => setCurrentView('users')} 
                  className={`hover:text-purple-200 transition whitespace-nowrap ${
                    currentView === 'users' ? 'font-bold underline' : ''
                  }`}
                >
                  Usuários
                </button>
                <button 
                  onClick={() => setCurrentView('settings')} 
                  className={`hover:text-purple-200 transition whitespace-nowrap ${
                    currentView === 'settings' ? 'font-bold underline' : ''
                  }`}
                >
                  Configurações
                </button>
              </>
            )}
          </div>
            
          {/* Informações do Usuário - Direita */}
          <div className="hidden md:flex items-center border-l border-purple-400 pl-6" style={{ minWidth: '200px', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <span className="text-sm whitespace-nowrap">
              {currentUser?.name}
            </span>
            <button 
              onClick={handleLogout} 
              className="hover:text-purple-200 transition p-1 rounded hover:bg-purple-500"
              title="Sair"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>

          {/* Botão Menu Mobile */}
          <button 
            onClick={onToggleMenu} 
            className="md:hidden p-2 rounded hover:bg-purple-500 transition"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};