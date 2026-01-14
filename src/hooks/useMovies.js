import { useState, useEffect } from 'react';
import { storageService } from '../services/storageService';

export const useMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = () => {
    const savedMovies = storageService.getMovies();
    setMovies(savedMovies);
  };

  const addMovie = (movieData) => {
    const newMovie = {
      id: Date.now(),
      ...movieData
    };
    const updatedMovies = [...movies, newMovie];
    setMovies(updatedMovies);
    storageService.saveMovies(updatedMovies);
    return { success: true, movie: newMovie };
  };

  const deleteMovie = (movieId) => {
    const updatedMovies = movies.filter(m => m.id !== movieId);
    setMovies(updatedMovies);
    storageService.saveMovies(updatedMovies);
    return { success: true };
  };

  const updateMovie = (movieId, movieData) => {
    const updatedMovies = movies.map(m => 
      m.id === movieId ? { ...m, ...movieData } : m
    );
    setMovies(updatedMovies);
    storageService.saveMovies(updatedMovies);
    return { success: true };
  };

  const searchTMDb = async (query) => {
    const apiKey = storageService.getApiKey();
    if (!apiKey || apiKey === 'SUA_CHAVE_API_AQUI') {
      setError('Configure sua chave da API TMDb primeiro');
      return { success: false, error: 'API key not configured' };
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(query)}&language=pt-BR`
      );
      const data = await response.json();

      if (data.results) {
        const moviesWithDetails = await Promise.all(
          data.results.slice(0, 10).map(async (movie) => {
            const detailsResponse = await fetch(
              `https://api.themoviedb.org/3/movie/${movie.id}?api_key=${apiKey}&append_to_response=credits&language=pt-BR`
            );
            const details = await detailsResponse.json();

            return {
              tmdbId: movie.id,
              title: movie.title,
              year: movie.release_date ? movie.release_date.split('-')[0] : 'N/A',
              poster: movie.poster_path 
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
                : 'https://via.placeholder.com/200x300?text=Sem+Poster',
              synopsis: movie.overview || 'Sinopse não disponível',
              director: details.credits?.crew?.find(person => person.job === 'Director')?.name || 'Desconhecido',
              genre: details.genres?.map(g => g.name).join(', ') || 'Não especificado',
              actors: details.credits?.cast?.slice(0, 5).map(actor => actor.name).join(', ') || 'Não disponível',
              rating: movie.vote_average || 0
            };
          })
        );

        setLoading(false);
        return { success: true, movies: moviesWithDetails };
      }
    } catch (err) {
      console.error('Error searching TMDb:', err);
      setError('Erro ao buscar filmes. Verifique sua chave da API.');
      setLoading(false);
      return { success: false, error: err.message };
    }
  };

  const filterMovies = (searchTerm, filters) => {
    return movies.filter(movie => {
      const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDirector = !filters.director || 
        movie.director.toLowerCase().includes(filters.director.toLowerCase());
      const matchesGenre = !filters.genre || 
        movie.genre.toLowerCase().includes(filters.genre.toLowerCase());
      const matchesActor = !filters.actor || 
        movie.actors.toLowerCase().includes(filters.actor.toLowerCase());

      return matchesSearch && matchesDirector && matchesGenre && matchesActor;
    });
  };

  return {
    movies,
    loading,
    error,
    addMovie,
    deleteMovie,
    updateMovie,
    searchTMDb,
    filterMovies
  };
};