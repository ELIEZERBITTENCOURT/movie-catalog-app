import React, { useState } from 'react';
import { Input, Select } from '../ui/Input';
import { Button } from '../ui/Button';

export const UserForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'USER'
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.password) {
      alert('Por favor, preencha todos os campos');
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Cadastrar Novo Usuário</h2>

      <div className="space-y-4">
        <Input
          label="Nome"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Nome completo"
          required
        />

        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="email@exemplo.com"
          required
        />

        <Input
          label="Senha"
          type="password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          placeholder="••••••••"
          required
        />

        <Select
          label="Tipo de Usuário"
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          options={[
            { value: 'USER', label: 'Usuário' },
            { value: 'ADMIN', label: 'Admin' }
          ]}
        />

        <div className="flex gap-4 pt-4">
          <Button
            onClick={handleSubmit}
            variant="primary"
            size="lg"
            fullWidth
          >
            Cadastrar Usuário
          </Button>
          <Button
            onClick={onCancel}
            variant="secondary"
            size="lg"
            fullWidth
          >
            Cancelar
          </Button>
        </div>
      </div>
    </div>
  );
};