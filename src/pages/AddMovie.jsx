import React, { useState } from 'react';
import { MovieForm } from '../components/movies/MovieForm';
import { useMovies } from '../hooks/useMovies';
import { storageService } from '../services/storageService';

export const AddMovie = ({ onNavigate }) => {
  const { addMovie, searchTMDb, loading } = useMovies();
  const [searchResults, setSearchResults] = useState([]);
  const [apiKeySet] = useState(!!storageService.getApiKey());

  const handleSearch = async (query) => {
    const result = await searchTMDb(query);
    if (result.success) {
      setSearchResults(result.movies);
    } else {
      alert(result.error || 'Erro ao buscar filmes');
    }
  };

  const handleAddFromTMDb = (movie) => {
    addMovie(movie);
    alert('Filme adicionado com sucesso!');
    setSearchResults([]);
    onNavigate('movies');
  };

  return (
    <MovieForm
      onSearch={handleSearch}
      onAddFromTMDb={handleAddFromTMDb}
      loading={loading}
      searchResults={searchResults}
      apiKeySet={apiKeySet}
    />
  );
};