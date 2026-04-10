import { useParams, Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import SEO from '../components/SEO';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projectsData.find(p => p.id === id);

  if (!project) {
    return (
      <div className="container section" style={{ textAlign: 'center', paddingTop: '20vh' }}>
        <SEO title="Project Not Found" />
        <h1 className="hero-heading">Project not found</h1>
        <Link to="/work" className="hover-fade text-accent">&larr; Back to Work</Link>
      </div>
    );
  }

  return (
    <div className="container section">
      <SEO title={project.title} description={project.shortDescription} />
      <div style={{ marginBottom: 'var(--space-xl)' }}>
        <Link to="/work" className="hover-fade" style={{ display: 'inline-block', marginBottom: 'var(--space-md)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          &larr; Back to Work
        </Link>
        <h1 className="hero-heading" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', marginBottom: 'var(--space-xs)' }}>
          {project.title}
        </h1>
        <p className="text-accent" style={{ fontSize: '1.2rem' }}>
          {project.category} &mdash; {project.year}
        </p>
      </div>

      <div style={{ padding: 'var(--space-xl) 0', textAlign: 'center', backgroundColor: '#E8E5DF' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontStyle: 'italic', marginBottom: '1rem', fontWeight: 400 }}>
          Case study coming soon.
        </h3>
        <p style={{ opacity: 0.6 }}>Check back later for full project details and imagery.</p>
      </div>
    </div>
  );
}
