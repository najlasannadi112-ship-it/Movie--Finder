import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPopularShows } from "../services/api";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

export default function Home({ favorites, toggleFavorite }) {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getPopularShows()
      .then((data) => setShows(data.slice(0, 12)))
      .catch(() => setError("Impossible de charger les programmes. Vérifiez votre connexion puis réessayez."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">VOTRE UNIVERS CINÉ & SÉRIES</p>
          <h1>Trouvez votre prochaine <span>histoire.</span></h1>
          <Link to="/movies" className="primary-button">Explorer le catalogue</Link>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="play-circle">▶</div><span className="art-label">YOUR NEXT WATCH</span></div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <div><p className="eyebrow">À DÉCOUVRIR</p><h2>Programmes populaires</h2></div>
          <Link to="/movies" className="text-link">Voir tout →</Link>
        </div>
        {loading && <Loader />}
        {error && <p className="error-message">{error}</p>}
        {!loading && !error && (
          <div className="movie-grid">
            {shows.map((show) => <MovieCard key={show.id} movie={show} isFavorite={favorites.some((item) => item.id === show.id)} onToggleFavorite={toggleFavorite} />)}
          </div>
        )}
      </section>
    </>
  );
}