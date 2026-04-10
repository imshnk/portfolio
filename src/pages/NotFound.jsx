import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <div className="container section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <SEO title="404 - Page Not Found" description="The page you are looking for does not exist." />
      <h1 className="hero-heading" style={{ fontSize: 'clamp(6rem, 15vw, 10rem)', margin: '0' }}>
        404
      </h1>
      <p className="text-large" style={{ marginTop: 'var(--space-md)' }}>
        Oops! The page you're looking for couldn't be found.
      </p>
      <Link to="/" className="btn-primary hover-fade" style={{ marginTop: 'var(--space-lg)', textDecoration: 'none', display: 'inline-block' }}>
        Return Home
      </Link>
    </div>
  );
}
