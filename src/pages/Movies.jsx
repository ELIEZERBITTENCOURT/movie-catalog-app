import React, { useState } from 'react';
import { MovieFilters } from '../components/movies/MovieFilters';
import { MovieList } from '../components/movies/MovieList';
import { useMovies } from '../hooks/useMovies';
import { useVotes } from '../hooks/useVotes';
import { useAuth } from '../contexts/AuthContext';

export const Movies = () => {
  const { currentUser } = useAuth();
  const { movies, deleteMovie, filterMovies } = useMovies();
  const { addVote, getUserVote, getMovieRating } = useVotes(currentUser?.id);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ director: '', genre: '', actor: '' });

  const filteredMovies = filterMovies(searchTerm, filters);

  const handleVote = (movieId, rating) => {
    addVote(movieId, rating);
  };

  const handleDelete = (movieId) => {
    if (window.confirm('Deseja realmente excluir este filme?')) {
      deleteMovie(movieId);
    }
  };

  return (
    <div>
      <MovieFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filters={filters}
        setFilters={setFilters}
      />

      <MovieList
        movies={filteredMovies}
        getMovieRating={getMovieRating}
        getUserVote={getUserVote}
        onVote={handleVote}
        onDelete={handleDelete}
        isAdmin={currentUser?.role === 'ADMIN'}
      />
    </div>
  );
};