import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import { searchMovies, getHeroMovie, MOVIE_CATEGORIES, type Movie } from './services/omdbApi';

const App: React.FC = () => {
  const [heroMovie, setHeroMovie] = useState<Movie | null>(null);
  const [movieRows, setMovieRows] = useState<{ title: string; movies: Movie[] }[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch hero movie
        const hero = await getHeroMovie();
        setHeroMovie(hero);

        // Fetch movies for each category
        const rows = await Promise.all(
          MOVIE_CATEGORIES.map(async (category) => {
            const movies = await searchMovies(category.query, 1);
            return {
              title: category.title,
              movies: movies.slice(0, 10), // Limit to 10 movies per row
            };
          })
        );

        setMovieRows(rows);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="app">
      <Navbar />
      <Hero movie={heroMovie} />
      
      <div className="app__content">
        {isLoading ? (
          <div className="loading">
            <div className="loading__spinner"></div>
            <p>Loading movies...</p>
          </div>
        ) : (
          movieRows.map((row, index) => (
            <MovieRow 
              key={row.title} 
              title={row.title} 
              movies={row.movies} 
            />
          ))
        )}
      </div>

      <footer className="footer">
        <div className="footer__content">
          <div className="footer__socials">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
            </svg>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
            </svg>
          </div>
          <div className="footer__links">
            <span>Audio Description</span>
            <span>Help Center</span>
            <span>Gift Cards</span>
            <span>Media Center</span>
            <span>Investor Relations</span>
            <span>Jobs</span>
            <span>Terms of Use</span>
            <span>Privacy</span>
            <span>Legal Notices</span>
            <span>Cookie Preferences</span>
            <span>Corporate Information</span>
            <span>Contact Us</span>
          </div>
          <p className="footer__copyright">© 2026 Netflix Clone. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
