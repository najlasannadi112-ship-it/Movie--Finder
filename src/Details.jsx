import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails } from "./api";

function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMovieDetails(id)
      .then((data) => setMovie(data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="message">Chargement...</p>;

  if (!movie) return <p className="message">Film introuvable.</p>;

  return (
    <div className="container details-page">
      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : ""
        }
        alt={movie.title}
      />

      <div className="details-info">
        <h1>{movie.title}</h1>

      
        <p>📅 Date de sortie : {movie.release_date || "Non disponible"}</p>
        <p>⏱️ Durée : {movie.runtime || "Non disponible"} minutes</p>

        <h3>Synopsis</h3>
        <p>{movie.overview || "Aucune description disponible."}</p>

        <Link to="/movies" className="details-btn">
          Retour aux films
        </Link>
      </div>
    </div>
  );
}

export default Details;