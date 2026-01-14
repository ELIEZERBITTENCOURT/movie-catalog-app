import { useEffect, useState } from 'react';
import { getItem, setItem } from '../services/storageService';
import { useAuth } from '../contexts/AuthContext';

export function useUsers() {
  const { currentUser } = useAuth();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers(
      getItem('users', [
        { id: 1, name: 'Admin', email: 'admin@movie.com', password: 'admin123', role: 'ADMIN' }
      ])
    );
  }, []);

  const addUser = user => {
    const updated = [...users, user];
    setUsers(updated);
    setItem('users', updated);
  };

  const deleteUser = userId => {
    if (userId === currentUser.id) {
      alert('Você não pode excluir seu próprio usuário');
      return;
    }

    if (!window.confirm('Deseja realmente excluir este usuário?')) return;

    const updated = users.filter(u => u.id !== userId);
    setUsers(updated);
    setItem('users', updated);
  };

  return {
    users,
    addUser,
    deleteUser
  };
}
