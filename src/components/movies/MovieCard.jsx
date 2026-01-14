import React from 'react';
import { Star, Trash2 } from 'lucide-react';
import { RatingButtons } from './RatingButtons';
import { Button } from '../ui/Button';

export const MovieCard = ({ 
  movie, 
  rating, 
  userVote, 
  onVote, 
  onDelete, 
  isAdmin 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
      <img 
        src={movie.poster} 
        alt={movie.title} 
        className="w-full h-64 object-cover"
      />

      <div className="p-4">
        <h3 className="text-xl font-bold mb-2">{movie.title}</h3>
        <p className="text-sm text-gray-600 mb-1">Diretor: {movie.director}</p>
        <p className="text-sm text-gray-600 mb-1">Gênero: {movie.genre}</p>
        <p className="text-sm text-gray-600 mb-1">Ano: {movie.year}</p>
        {movie.synopsis && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{movie.synopsis}</p>
        )}

        <div className="flex items-center mb-3">
          <Star className="w-5 h-5 text-yellow-500 mr-1 fill-current" />
          <span className="font-semibold">{rating}</span>
          <span className="text-gray-500 text-sm ml-1">/4</span>
        </div>

        <div className="mb-3">
          <RatingButtons 
            movieId={movie.id}
            currentVote={userVote}
            onVote={onVote}
          />
        </div>

        {isAdmin && (
          <Button
            onClick={() => onDelete(movie.id)}
            variant="danger"
            size="sm"
            fullWidth
            icon={Trash2}
          >
            Excluir
          </Button>
        )}
      </div>
    </div>
  );
};