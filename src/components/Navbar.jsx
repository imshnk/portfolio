import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="navbar-logo hover-fade" onClick={() => setIsOpen(false)} aria-label="Home page">
          Katrina Romulo
        </NavLink>

        {/* Desktop Nav */}
        <nav className="navbar-nav desktop-only" aria-label="Desktop navigation">
          <ul className="nav-list">
            <li><NavLink to="/work" className="nav-link hover-fade" aria-label="View work portfolio">Work</NavLink></li>
            <li><NavLink to="/about" className="nav-link hover-fade" aria-label="About Katrina">About</NavLink></li>
            <li><NavLink to="/contact" className="nav-link hover-fade" aria-label="Contact information">Contact</NavLink></li>
          </ul>
        </nav>

        {/* Mobile Nav Toggle */}
        <button className="navbar-toggle mobile-only hover-fade" onClick={toggleMenu} aria-expanded={isOpen} aria-label="Toggle mobile menu">
          {isOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <nav className="mobile-overlay" aria-label="Mobile navigation">
          <ul className="mobile-nav-list">
            <li><NavLink to="/" className="nav-link hover-fade" onClick={toggleMenu} aria-label="Home page">Home</NavLink></li>
            <li><NavLink to="/work" className="nav-link hover-fade" onClick={toggleMenu} aria-label="View work portfolio">Work</NavLink></li>
            <li><NavLink to="/about" className="nav-link hover-fade" onClick={toggleMenu} aria-label="About Katrina">About</NavLink></li>
            <li><NavLink to="/contact" className="nav-link hover-fade" onClick={toggleMenu} aria-label="Contact information">Contact</NavLink></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
