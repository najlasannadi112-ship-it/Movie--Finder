import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="logo">
        <span>🎬</span> MovieFinder
      </div>

      <div className="nav-links">
        <button onClick={() => navigate("/")}>
          Accueil
        </button>

        <button onClick={() => navigate("/movies")}>
          🔍 Recherche
        </button>

        <button onClick={() => navigate("/favorites")}>
          ❤️ Favoris
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
