import React from 'react';
import { UserForm } from '../components/users/UserForm';
import { useAuth } from '../contexts/AuthContext';

export const AddUser = ({ onNavigate }) => {
  const { addUser } = useAuth();

  const handleSubmit = (userData) => {
    const result = addUser(userData);
    if (result.success) {
      alert('Usuário cadastrado com sucesso!');
      onNavigate('users');
    }
  };

  const handleCancel = () => {
    onNavigate('users');
  };

  return (
    <UserForm
      onSubmit={handleSubmit}
      onCancel={handleCancel}
    />
  );
};