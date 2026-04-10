import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectsData, projectCategories } from '../data/projectsData';
import SEO from '../components/SEO';

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [filteredProjects, setFilteredProjects] = useState(projectsData);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Trigger fade animation
    setIsAnimating(true);
    
    // Slight timeout allows React to render the classes, then we trigger the new state
    const timer = setTimeout(() => {
      if (activeFilter === 'All') {
        setFilteredProjects(projectsData);
      } else {
        setFilteredProjects(projectsData.filter(p => p.category === activeFilter));
      }
      setIsAnimating(false);
    }, 300); // 300ms matches the fade-out duration

    return () => clearTimeout(timer);
  }, [activeFilter]);

  return (
    <div className="container section">
      <SEO title="Selected Works" description="Explore the full design portfolio, filtering by brand identity, illustration, print, and social media." />
      
      {/* Filter Bar */}
      <div className="filter-bar">
        <button 
          className={`filter-btn ${activeFilter === 'All' ? 'active' : ''}`}
          onClick={() => setActiveFilter('All')}
        >
          All
        </button>
        {projectCategories.map(category => (
          <button 
            key={category}
            className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
            onClick={() => setActiveFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className={`grid grid-cols-2 ${isAnimating ? 'fade-out' : 'fade-in'}`}>
        {filteredProjects.map((project, index) => (
          <Link 
            to={`/work/${project.id}`} 
            key={project.id} 
            className="zoom-card" 
            style={{ 
              display: 'block', 
              textDecoration: 'none',
              marginTop: index % 2 !== 0 ? 'var(--space-xl)' : '0' // Masonry staggered offset on desktop
            }}
          >
            <div style={{ overflow: 'hidden', aspectRatio: '4/3', marginBottom: '1rem', backgroundColor: '#E8E5DF' }}>
              <img 
                src={project.coverImage} 
                alt={project.title} 
                loading="lazy"
                className="img-dominant" 
                style={{ 
                  backgroundColor: 'transparent', 
                  width: '100%', 
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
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
                {project.category} &mdash; {project.year}
              </p>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}
