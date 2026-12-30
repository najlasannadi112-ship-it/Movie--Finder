
import React from "react";
import MovieCard from "./MovieCard";

function Favorites({ favorites, toggleFavorite }) {
  return (
    <div className="container">
      <h1 className="section-title">Mes films favoris ❤️</h1>

      {favorites.length === 0 ? (
        <p className="message">
          Vous n'avez pas encore ajouté de films favoris.
        </p>
      ) : (
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
