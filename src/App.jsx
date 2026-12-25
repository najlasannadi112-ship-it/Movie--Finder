import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import Details from "./pages/Details";
import Favorites from "./pages/Favorites";
import Contact from "./pages/Contact";

export default function App() {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("movie-finder-favorites")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("movie-finder-favorites", JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(show) {
    setFavorites((current) =>
      current.some((item) => item.id === show.id)
        ? current.filter((item) => item.id !== show.id)
        : [...current, show]
    );
  }

  return (
    <div className="app-shell">
      <Navbar favoritesCount={favorites.length} />
      <main>
        <Routes>
          <Route path="/" element={<Home favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/movies" element={<Movies favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/favorites" element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<div className="container"><h2>Page introuvable</h2></div>} />
        </Routes>
      </main>
      <footer className="footer">© 2026 Movie Finder · Projet Front-End React</footer>
    </div>
  );
}