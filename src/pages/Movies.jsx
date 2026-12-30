
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getMovies = async () => {
      try {
        const response = await axios.get(
          "https://api.tvmaze.com/shows?page=0"
        );

        // نختارو غير برامج الأطفال والأنيميشن
        const familyMovies = response.data
          .filter((movie) =>
            movie.genres?.some((genre) =>
              ["Children", "Animation"].includes(genre)
            )
          )
          .slice(0, 8);

        setMovies(familyMovies);
      } catch (err) {
        setError("Impossible de charger les programmes.");
      } finally {
        setLoading(false);
      }
    };

    getMovies();
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Chargement...</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: "center" }}>{error}</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Programmes pour toute la famille
      </h1>

      {movies.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          Aucun programme disponible.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "25px",
          }}
        >
          {movies.map((movie) => (
            <div
              key={movie.id}
              style={{
                background: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 3px 12px rgba(0,0,0,0.12)",
                paddingBottom: "15px",
              }}
            >
              <img
                src={
                  movie.image?.medium ||
                  "https://placehold.co/300x400?text=No+Image"
                }
                alt={movie.name}
                style={{
                  width: "100%",
                  height: "260px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "12px" }}>
                <h3>{movie.name}</h3>

                <p>
                  {movie.genres?.join(" • ")}
                </p>

                <Link
                  to={`/details/${movie.id}`}
                  style={{
                    display: "inline-block",
                    background: "#e879a5",
                    color: "white",
                    padding: "9px 15px",
                    borderRadius: "7px",
                    textDecoration: "none",
                  }}
                >
                  Voir détails
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Movies;
