import React, { useState } from 'react';
import { Film } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';

export const LoginForm = ({ onLoginSuccess, onRegisterClick }) => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = () => {
    const result = login(formData.email, formData.password);
    if (result.success) {
      onLoginSuccess();
    } else {
      setError(result.error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="flex items-center justify-center mb-6">
          <Film className="w-12 h-12 text-purple-600 mr-3" />
          <h1 className="text-3xl font-bold text-gray-800">MovieCatalog</h1>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="seu@email.com"
            required
          />

          <Input
            label="Senha"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            onKeyPress={handleKeyPress}
            placeholder="••••••••"
            required
          />

          <Button
            onClick={handleSubmit}
            variant="primary"
            size="lg"
            fullWidth
          >
            Entrar
          </Button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-4">
          Não tem uma conta?{' '}
          <button
            onClick={onRegisterClick}
            className="text-purple-600 font-medium hover:underline"
          >
            Registre-se
          </button>
        </p>
      </div>
    </div>
  );
};