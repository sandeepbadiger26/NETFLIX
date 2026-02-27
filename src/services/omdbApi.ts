import axios from 'axios';

const API_KEY = '84d1169f';
const BASE_URL = 'https://www.omdbapi.com/';

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
  Plot?: string;
  Genre?: string;
  imdbRating?: string;
}

export interface SearchResponse {
  Search: Movie[];
  totalResults: string;
  Response: string;
}

export const searchMovies = async (query: string, page: number = 1): Promise<Movie[]> => {
  try {
    const response = await axios.get<SearchResponse>(BASE_URL, {
      params: {
        apikey: API_KEY,
        s: query,
        page: page,
        type: 'movie',
      },
    });
    
    if (response.data.Response === 'True' && response.data.Search) {
      return response.data.Search;
    }
    return [];
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  }
};

export const getMovieDetails = async (imdbID: string): Promise<Movie | null> => {
  try {
    const response = await axios.get<Movie>(BASE_URL, {
      params: {
        apikey: API_KEY,
        i: imdbID,
        plot: 'short',
      },
    });
    
    if (response.data) {
      return response.data;
    }
    return null;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

// Predefined search queries for different categories
export const MOVIE_CATEGORIES = [
  { title: 'Trending Now', query: 'action' },
  { title: 'Top Rated', query: 'drama' },
  { title: 'Action Movies', query: 'thriller' },
  { title: 'Comedies', query: 'comedy' },
  { title: 'Sci-Fi', query: 'sci-fi' },
  { title: 'Horror', query: 'horror' },
];

export const getHeroMovie = async (): Promise<Movie | null> => {
  const heroMovies = await searchMovies('marvel', 1);
  if (heroMovies.length > 0) {
    const randomIndex = Math.floor(Math.random() * Math.min(5, heroMovies.length));
    const details = await getMovieDetails(heroMovies[randomIndex].imdbID);
    return details;
  }
  return null;
};
