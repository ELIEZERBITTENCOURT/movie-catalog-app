import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { MobileMenu } from './components/layout/MobileMenu';
import { LoginForm } from './components/auth/LoginForm';
import { RegisterForm } from './components/auth/RegisterForm';
import { Movies } from './pages/Movies';
import { AddMovie } from './pages/AddMovie';
import { Users } from './pages/Users';
import { AddUser } from './pages/AddUser';
import { Settings } from './pages/Settings';

const AppContent = () => {
  const { currentUser } = useAuth();
  const [currentView, setCurrentView] = useState('movies');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [authView, setAuthView] = useState('login');

  const handleLoginSuccess = () => {
    setCurrentView('movies');
    setAuthView('login');
  };

  const handleRegisterSuccess = () => {
    setAuthView('login');
  };

  const handleToggleMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  const handleNavigate = (view) => {
    setCurrentView(view);
    setShowMobileMenu(false);
  };

  if (!currentUser) {
    if (authView === 'register') {
      return (
        <RegisterForm 
          onRegisterSuccess={handleRegisterSuccess}
          onBackToLogin={() => setAuthView('login')}
        />
      );
    }
    return (
      <LoginForm 
        onLoginSuccess={handleLoginSuccess}
        onRegisterClick={() => setAuthView('register')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar
        currentView={currentView}
        setCurrentView={handleNavigate}
        onToggleMenu={handleToggleMenu}
      />

      <div className="relative">
        {showMobileMenu && (
          <div className="bg-purple-600 text-white">
            <div className="max-w-7xl mx-auto px-4">
              <MobileMenu
                isOpen={showMobileMenu}
                onClose={() => setShowMobileMenu(false)}
                currentView={currentView}
                setCurrentView={handleNavigate}
              />
            </div>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {currentView === 'movies' && <Movies />}
        {currentView === 'addMovie' && currentUser.role === 'ADMIN' && (
          <AddMovie onNavigate={handleNavigate} />
        )}
        {currentView === 'users' && currentUser.role === 'ADMIN' && (
          <Users onNavigate={handleNavigate} />
        )}
        {currentView === 'addUser' && currentUser.role === 'ADMIN' && (
          <AddUser onNavigate={handleNavigate} />
        )}
        {currentView === 'settings' && currentUser.role === 'ADMIN' && (
          <Settings />
        )}
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;