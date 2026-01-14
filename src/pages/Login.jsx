import { useState } from 'react';
import LoginForm from '../components/auth/LoginForm';
import { useAuth } from '../contexts/AuthContext';
import { getItem } from '../services/storageService';

export default function Login({ onLogin }) {
  const { setCurrentUser } = useAuth();
  const [form, setForm] = useState({});

  const users = getItem('users', [
    { id: 1, name: 'Admin', email: 'admin@movie.com', password: 'admin123', role: 'ADMIN' }
  ]);

  const handleLogin = () => {
    const user = users.find(
      u => u.email === form.email && u.password === form.password
    );

    if (!user) return alert('Credenciais inválidas');

    setCurrentUser(user);
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 to-indigo-900">
      <div className="bg-white p-8 rounded-2xl w-full max-w-md">
        <LoginForm
          values={form}
          onChange={(field, value) => setForm({ ...form, [field]: value })}
          onSubmit={handleLogin}
        />
      </div>
    </div>
  );
}
