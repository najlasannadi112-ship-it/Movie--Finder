
import React, { useEffect, useState } from "react";
import { getMovies } from "./api";
import MovieCard from "./MovieCard";

function Movies({ favorites, toggleFavorite }) {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getMovies().then((data) => setMovies(data));
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="section-title">Rechercher des films 🎬</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Rechercher un film..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={() => setSearch(search.trim())}>
          Rechercher
        </button>
      </div>

      <div className="movies-grid">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          ))
        ) : (
          <p className="message">Aucun film trouvé.</p>
        )}
      </div>
    </div>
  );
}

export default Movies;
