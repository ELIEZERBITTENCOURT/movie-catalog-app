import React from 'react';
import { Plus } from 'lucide-react';
import { UserTable } from '../components/users/UserTable';
import { Button } from '../components/ui/Button';
import { useAuth } from '../contexts/AuthContext';

export const Users = ({ onNavigate }) => {
  const { users, currentUser, deleteUser } = useAuth();

  const handleDelete = (userId) => {
    if (window.confirm('Deseja realmente excluir este usuário?')) {
      const result = deleteUser(userId);
      if (result.success) {
        alert('Usuário excluído com sucesso!');
      } else {
        alert(result.error);
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Usuários</h2>
        <Button
          onClick={() => onNavigate('addUser')}
          variant="primary"
          icon={Plus}
        >
          Novo Usuário
        </Button>
      </div>

      <UserTable
        users={users}
        currentUserId={currentUser?.id}
        onDelete={handleDelete}
      />
    </div>
  );
};