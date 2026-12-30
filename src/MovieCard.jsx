import React from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie, favorites, toggleFavorite }) {
  const isFavorite = favorites.some(
    (item) => item.id === movie.id
  );

  const image = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <div className="movie-card">
      <div className="poster">
        {image ? (
          <img src={image} alt={movie.title} />
        ) : (
          <div className="no-image">No Image</div>
        )}

        <button
          className="favorite-btn"
          onClick={() => toggleFavorite(movie)}
        >
          {isFavorite ? "❤️" : "♡"}
        </button>
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>


        <Link to={`/details/${movie.id}`} className="details-btn">
          Voir détails
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;
