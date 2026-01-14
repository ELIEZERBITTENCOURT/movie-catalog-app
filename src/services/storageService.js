// Service para gerenciar o localStorage
export const storageService = {
  // Movies
  getMovies: () => {
    try {
      const movies = localStorage.getItem('movies');
      return movies ? JSON.parse(movies) : [];
    } catch (error) {
      console.error('Error getting movies:', error);
      return [];
    }
  },

  saveMovies: (movies) => {
    try {
      localStorage.setItem('movies', JSON.stringify(movies));
      return true;
    } catch (error) {
      console.error('Error saving movies:', error);
      return false;
    }
  },

  // Users
  getUsers: () => {
    try {
      const users = localStorage.getItem('users');
      return users ? JSON.parse(users) : [];
    } catch (error) {
      console.error('Error getting users:', error);
      return [];
    }
  },

  saveUsers: (users) => {
    try {
      localStorage.setItem('users', JSON.stringify(users));
      return true;
    } catch (error) {
      console.error('Error saving users:', error);
      return false;
    }
  },

  // Votes
  getVotes: () => {
    try {
      const votes = localStorage.getItem('votes');
      return votes ? JSON.parse(votes) : {};
    } catch (error) {
      console.error('Error getting votes:', error);
      return {};
    }
  },

  saveVotes: (votes) => {
    try {
      localStorage.setItem('votes', JSON.stringify(votes));
      return true;
    } catch (error) {
      console.error('Error saving votes:', error);
      return false;
    }
  },

  // TMDb API Key
  getApiKey: () => {
    try {
      return localStorage.getItem('tmdb_api_key') || '';
    } catch (error) {
      console.error('Error getting API key:', error);
      return '';
    }
  },

  saveApiKey: (apiKey) => {
    try {
      localStorage.setItem('tmdb_api_key', apiKey);
      return true;
    } catch (error) {
      console.error('Error saving API key:', error);
      return false;
    }
  },

  // Clear all data
  clearAll: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }
};