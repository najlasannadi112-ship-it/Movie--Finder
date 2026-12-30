import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getShowById } from "../services/api";
import Loader from "../components/Loader";

export default function Details() {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getShowById(id)
      .then(setShow)
      .catch(() => setError("Les détails de ce programme ne sont pas disponibles."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (error || !show) return <section className="container page-section"><p className="error-message">{error || "Programme introuvable."}</p><Link className="primary-button" to="/movies">Retour</Link></section>;

  return (
    <section className="container details-layout">
      {show.image?.original ? <img className="details-poster" src={show.image.original} alt={show.name} /> : <div className="details-poster placeholder">🎬</div>}
      <div className="details-copy">
        <p className="eyebrow">FICHE DU PROGRAMME</p>
        <h1>{show.name}</h1>
        <div className="detail-tags">
          <span>★ {show.rating?.average ?? "Non noté"}</span>
          <span>{show.premiered || "Date inconnue"}</span>
          <span>{show.status || "Statut inconnu"}</span>
        </div>
        <p><strong>Genres :</strong> {show.genres?.join(", ") || "Non précisés"}</p>
        <p><strong>Langue :</strong> {show.language || "Non précisée"}</p>
        <p><strong>Durée :</strong> {show.averageRuntime ? `${show.averageRuntime} minutes` : "Non précisée"}</p>
        <h2>Synopsis</h2>
        <div className="summary" dangerouslySetInnerHTML={{ __html: show.summary || "<p>Aucun résumé disponible.</p>" }} />
        <Link to="/movies" className="primary-button">← Retour au catalogue</Link>
      </div>
    </section>
  );
}