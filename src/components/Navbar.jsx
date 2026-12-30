import { NavLink, Link } from "react-router-dom";

export default function Navbar({ favoritesCount }) {
  return (
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-icon">▶</span> Movie<span>Finder</span></Link>
      <nav>
        <NavLink to="/" end>Accueil</NavLink>
        <NavLink to="/movies">Explorer</NavLink>
        <NavLink to="/favorites">Favoris <span className="count">{favoritesCount}</span></NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}