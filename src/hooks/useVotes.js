import { useState, useEffect } from 'react';
import { storageService } from '../services/storageService';

export const useVotes = (currentUserId) => {
  const [votes, setVotes] = useState({});

  useEffect(() => {
    loadVotes();
  }, []);

  const loadVotes = () => {
    const savedVotes = storageService.getVotes();
    setVotes(savedVotes);
  };

  const addVote = (movieId, rating) => {
    if (!currentUserId) return { success: false, error: 'User not logged in' };

    const voteKey = `${currentUserId}-${movieId}`;
    const updatedVotes = { ...votes, [voteKey]: rating };
    setVotes(updatedVotes);
    storageService.saveVotes(updatedVotes);
    return { success: true };
  };

  const getUserVote = (movieId) => {
    if (!currentUserId) return 0;
    return votes[`${currentUserId}-${movieId}`] || 0;
  };

  const getMovieRating = (movieId) => {
    const movieVotes = Object.keys(votes)
      .filter(key => key.endsWith(`-${movieId}`))
      .map(key => votes[key]);

    if (movieVotes.length === 0) return 0;
    return (movieVotes.reduce((a, b) => a + b, 0) / movieVotes.length).toFixed(1);
  };

  const getMovieVoteCount = (movieId) => {
    return Object.keys(votes)
      .filter(key => key.endsWith(`-${movieId}`))
      .length;
  };

  return {
    votes,
    addVote,
    getUserVote,
    getMovieRating,
    getMovieVoteCount
  };
};