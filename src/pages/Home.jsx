import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Home() {
  const projects = [
    { id: 1, title: 'Project One', category: 'Brand Identity', image: '' },
    { id: 2, title: 'Project Two', category: 'Print & Poster', image: '' },
    { id: 3, title: 'Project Three', category: 'Illustration', image: '' },
    { id: 4, title: 'Project Four', category: 'Social Media Design', image: '' },
    { id: 5, title: 'Project Five', category: 'Brand Identity', image: '' },
    { id: 6, title: 'Project Six', category: 'Print & Poster', image: '' },
  ];

  return (
    <div className="container">
      <SEO title="Home" description="Multidisciplinary graphic designer specializing in Brand Identity and Print Design." />
      {/* 1. HERO SECTION */}
      <section style={{ paddingTop: 'clamp(80px, 10vw, 120px)', paddingBottom: 'var(--space-xl)' }}>
        <h1 
          className="hero-heading" 
          style={{ 
            fontStyle: 'italic', 
            marginBottom: 'var(--space-md)',
            lineHeight: 1.1 
          }}
        >
          Katrina Romulo is a multidisciplinary graphic designer.
        </h1>
        <p 
          style={{ 
            fontFamily: 'var(--font-body)', 
            fontSize: '1.25rem', 
            lineHeight: '1.6', 
            maxWidth: '600px',
            margin: 0
          }}
        >
          Brand Identity <br />
          Print &amp; Poster <br />
          Illustration &amp; Social Media Design
        </p>
      </section>

      {/* 2. WORK GRID */}
      <section className="grid grid-cols-2" style={{ paddingBottom: 'var(--space-xl)' }}>
        {projects.map((project) => (
          <Link to="/work" key={project.id} className="card-hover" style={{ display: 'block', textDecoration: 'none' }}>
            <div style={{ overflow: 'hidden', aspectRatio: '4/3', marginBottom: '1rem', backgroundColor: '#E8E5DF' }}>
              <div 
                className="img-dominant" 
                style={{ 
                  backgroundColor: 'transparent', 
                  width: '100%', 
                  height: '100%',
                  transformOrigin: 'center'
                }}
              ></div>
            </div>
            <div>
              <h3 
                style={{ 
                  fontFamily: 'var(--font-body)', 
                  fontWeight: 500, 
                  fontSize: '16px', 
                  marginBottom: '4px',
                  color: 'var(--text-color)' 
                }}
              >
                {project.title}
              </h3>
              <p 
                style={{ 
                  fontFamily: 'var(--font-body)',
                  fontSize: '11px', 
                  textTransform: 'uppercase', 
                  color: 'var(--text-color)', 
                  opacity: 0.6, 
                  letterSpacing: '0.05em',
                  margin: 0
                }}
              >
                {project.category}
              </p>
            </div>
          </Link>
        ))}
      </section>

      {/* 3. BRIEF CONTACT TEASER */}
      <section style={{ textAlign: 'center', paddingBottom: '120px' }}>
        <Link 
          to="/contact" 
          className="hover-fade" 
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '8px', 
            fontSize: '1.1rem',
            fontFamily: 'var(--font-body)',
            color: 'var(--text-color)',
            textDecoration: 'none'
          }}
        >
          Let's work together. <span>&rarr;</span>
        </Link>
      </section>
    </div>
  );
}
