import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <p className="footer-title">Katrina Romulo &copy; {currentYear}</p>
          <p className="footer-subtitle">Graphic Designer & Art Director</p>
        </div>
        
        <ul className="footer-socials">
          <li><Link to="#" className="nav-link hover-fade">Instagram</Link></li>
          <li><Link to="#" className="nav-link hover-fade">Behance</Link></li>
          <li><Link to="#" className="nav-link hover-fade">LinkedIn</Link></li>
        </ul>
      </div>
    </footer>
  );
}
