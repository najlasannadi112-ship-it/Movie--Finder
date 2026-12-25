import { Link } from "react-router-dom";

export default function MovieCard({ movie, isFavorite, onToggleFavorite }) {
  const image = movie.image?.medium || movie.image?.original;

  return (
    <article className="movie-card">
      <div className="poster-wrap">
        {image ? <img className="poster" src={image} alt={movie.name} loading="lazy" /> : <div className="poster placeholder">🎬</div>}
        <button
          type="button"
          className={`heart-button ${isFavorite ? "selected" : ""}`}
          onClick={() => onToggleFavorite(movie)}
          aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          title={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
      <div className="card-content">
        <h3>{movie.name}</h3>
        <p className="muted">{movie.genres?.slice(0, 2).join(" · ") || "Programme"}</p>
        <div className="card-bottom">
          
        
        </div>
      </div>
    </article>
  );
}