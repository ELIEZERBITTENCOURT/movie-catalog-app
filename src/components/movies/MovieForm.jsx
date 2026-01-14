import React, { useState } from 'react';
import { Search, Loader, Plus } from 'lucide-react';
import { Input, TextArea } from '../ui/Input';
import { Button } from '../ui/Button';

export const MovieForm = ({ onSearch, onAddFromTMDb, loading, searchResults, apiKeySet }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div>
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold mb-6">Buscar Filme no TMDb</h2>

        <div className="flex gap-4 mb-4">
          <Input
            placeholder="Digite o nome do filme..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button
            onClick={handleSearch}
            disabled={loading || !searchQuery.trim()}
            icon={loading ? Loader : Search}
            variant="primary"
          >
            {loading ? 'Buscando...' : 'Buscar'}
          </Button>
        </div>

        {!apiKeySet && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              Configure sua chave da API TMDb em Configurações para usar esta funcionalidade.
            </p>
          </div>
        )}
      </div>

      {searchResults && searchResults.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {searchResults.map(movie => (
            <div key={movie.tmdbId} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src={movie.poster} 
                alt={movie.title} 
                className="w-full h-64 object-cover"
              />

              <div className="p-4">
                <h3 className="text-lg font-bold mb-2">{movie.title}</h3>
                <p className="text-sm text-gray-600 mb-1">Diretor: {movie.director}</p>
                <p className="text-sm text-gray-600 mb-1">Ano: {movie.year}</p>
                <p className="text-sm text-gray-600 mb-1">Gênero: {movie.genre}</p>
                <p className="text-sm text-gray-600 mb-3 line-clamp-3">{movie.synopsis}</p>

                <Button
                  onClick={() => onAddFromTMDb(movie)}
                  variant="success"
                  size="sm"
                  fullWidth
                  icon={Plus}
                >
                  Adicionar ao Catálogo
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};