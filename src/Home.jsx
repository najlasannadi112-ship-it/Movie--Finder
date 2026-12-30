import React, { useEffect, useState } from "react";
import { getMovies } from "./api";
import MovieCard from "./MovieCard";

function Home({ favorites, toggleFavorite }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMovies()
      .then((data) => setMovies(data))
      .catch(() => setError("Impossible de charger les films."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container">
      <section className="hero">
        <h1>Bienvenue sur MovieFinder 🎬</h1>
        <p>Découvrez vos films préférés et explorez le monde du cinéma.</p>
      </section>

      <h2 className="section-title">Films populaires</h2>

      {loading && <p className="message">Chargement...</p>}
      {error && <p className="message">{error}</p>}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;