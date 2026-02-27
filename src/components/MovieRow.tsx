import React, { useRef } from 'react';
import type { Movie } from '../services/omdbApi';

interface MovieRowProps {
  title: string;
  movies: Movie[];
}

const MovieRow: React.FC<MovieRowProps> = ({ title, movies }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { current } = rowRef;
      const scrollAmount = direction === 'left' ? -current.clientWidth * 0.75 : current.clientWidth * 0.75;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <div className="movie-row">
      <h2 className="movie-row__title">{title}</h2>
      <div className="movie-row__container">
        <button 
          className="movie-row__arrow movie-row__arrow--left"
          onClick={() => scroll('left')}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </button>
        
        <div className="movie-row__slider" ref={rowRef}>
          {movies.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
              <div className="movie-card__image-container">
                {movie.Poster !== 'N/A' ? (
                  <img 
                    src={movie.Poster} 
                    alt={movie.Title}
                    className="movie-card__image"
                    loading="lazy"
                  />
                ) : (
                  <div className="movie-card__placeholder">
                    <span>{movie.Title}</span>
                  </div>
                )}
                <div className="movie-card__overlay">
                  <h3 className="movie-card__title">{movie.Title}</h3>
                  <div className="movie-card__actions">
                    <button className="movie-card__button movie-card__button--play">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </button>
                    <button className="movie-card__button movie-card__button--add">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                      </svg>
                    </button>
                    <button className="movie-card__button movie-card__button--like">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button 
          className="movie-row__arrow movie-row__arrow--right"
          onClick={() => scroll('right')}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
