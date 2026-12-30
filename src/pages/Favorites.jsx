import MovieCard from "../components/MovieCard";
import { Link } from "react-router-dom";

export default function Favorites({ favorites, toggleFavorite }) {
  return (
    <section className="container page-section">
      <p className="eyebrow">VOTRE SÉLECTION</p>
      
      <p className="page-intro">Vos programmes préférés, réunis au même endroit.</p>
      {favorites.length === 0 ? (
        <div className="empty-state">
        
          <h2>Votre liste est encore vide</h2>
          <p>Ajoutez des programmes avec le cœur sur leur affiche.</p>
          <Link to="/movies" className="primary-button">Découvrir les programmes</Link>
        </div>
      ) : (
        <div className="movie-grid">
          {favorites.map((show) => <MovieCard key={show.id} movie={show} isFavorite onToggleFavorite={toggleFavorite} />)}
        </div>
      )}
    </section>
  );
}