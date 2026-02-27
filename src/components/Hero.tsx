import React from 'react';
import type { Movie } from '../services/omdbApi';

interface HeroProps {
  movie: Movie | null;
}

const Hero: React.FC<HeroProps> = ({ movie }) => {
  if (!movie) {
    return (
      <div className="hero hero--loading">
        <div className="hero__content">
          <h1 className="hero__title">Loading...</h1>
        </div>
      </div>
    );
  }

  const backgroundImage = movie.Poster !== 'N/A' 
    ? movie.Poster 
    : 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80';

  return (
    <div 
      className="hero"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(20, 20, 20, 0) 0%, rgba(20, 20, 20, 0.3) 50%, rgba(20, 20, 20, 1) 100%), url(${backgroundImage})`
      }}
    >
      <div className="hero__content">
        <h1 className="hero__title">{movie.Title}</h1>
        <div className="hero__meta">
          <span className="hero__rating">{movie.imdbRating || 'N/A'} Rating</span>
          <span className="hero__year">{movie.Year}</span>
          {movie.Genre && <span className="hero__genre">{movie.Genre.split(',')[0]}</span>}
        </div>
        <p className="hero__description">
          {movie.Plot || 'No description available.'}
        </p>
        <div className="hero__buttons">
          <button className="hero__button hero__button--play">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Play
          </button>
          <button className="hero__button hero__button--info">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
            </svg>
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
