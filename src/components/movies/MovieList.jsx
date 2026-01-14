import React from 'react';
import { Film } from 'lucide-react';
import { MovieCard } from './MovieCard';
import { EmptyState } from '../ui/EmptyState';

export const MovieList = ({ 
  movies, 
  getMovieRating, 
  getUserVote, 
  onVote, 
  onDelete, 
  isAdmin 
}) => {
  if (movies.length === 0) {
    return (
      <EmptyState
        icon={Film}
        title="Nenhum filme encontrado"
        description="Tente ajustar os filtros ou adicione novos filmes ao catálogo"
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {movies.map(movie => (
        <MovieCard
          key={movie.id}
          movie={movie}
          rating={getMovieRating(movie.id)}
          userVote={getUserVote(movie.id)}
          onVote={onVote}
          onDelete={onDelete}
          isAdmin={isAdmin}
        />
      ))}
    </div>
  );
};