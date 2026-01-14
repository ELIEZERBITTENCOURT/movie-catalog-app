import React from 'react';

export const RatingButtons = ({ movieId, currentVote, onVote }) => {
  return (
    <div>
      <p className="text-sm font-medium mb-2">Seu voto:</p>
      <div className="flex gap-2">
        {[0, 1, 2, 3, 4].map(rating => (
          <button
            key={rating}
            onClick={() => onVote(movieId, rating)}
            className={`px-3 py-1 rounded transition ${
              currentVote === rating
                ? 'bg-purple-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {rating}
          </button>
        ))}
      </div>
    </div>
  );
};