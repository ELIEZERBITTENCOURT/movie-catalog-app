import React from 'react';
import { Input } from '../ui/Input';

export const MovieFilters = ({ 
  searchTerm, 
  setSearchTerm, 
  filters, 
  setFilters 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4">Buscar Filmes</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          label="Nome do Filme"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar por nome..."
        />

        <Input
          label="Diretor"
          value={filters.director}
          onChange={(e) => setFilters({ ...filters, director: e.target.value })}
          placeholder="Filtrar por diretor..."
        />

        <Input
          label="Gênero"
          value={filters.genre}
          onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
          placeholder="Filtrar por gênero..."
        />

        <Input
          label="Ator/Atriz"
          value={filters.actor}
          onChange={(e) => setFilters({ ...filters, actor: e.target.value })}
          placeholder="Filtrar por ator..."
        />
      </div>
    </div>
  );
};