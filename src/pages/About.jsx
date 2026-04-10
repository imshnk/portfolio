import SEO from '../components/SEO';

export default function About() {
  const specialties = [
    {
      title: 'Brand Identity / Logos',
      description: 'Crafting cohesive and emotionally resonant brand systems from the ground up.'
    },
    {
      title: 'Print & Poster Design',
      description: 'Designing tangible experiences with a deep focus on material and typography.'
    },
    {
      title: 'Illustration',
      description: 'Creating custom, character-driven visual narratives for digital and print.'
    },
    {
      title: 'Social Media Design',
      description: 'Developing engaging and scalable visual assets for continuous online presence.'
    }
  ];

  const clients = [
    'Aura Botanica',
    'Modern Life Mag',
    'Lumina Coffee',
    'Neon Nights',
    'Studio K',
    'Tech Summit',
    'Oasis Wellness',
    'Symphony Hall'
  ];

  return (
    <div className="container section">
      <SEO title="About" description="Learn more about Shashank Singh, a New York based graphic designer and art director." />
      
      {/* Top Section - 2 Columns */}
      <div className="grid grid-asymmetric" style={{ alignItems: 'flex-start' }}>
        
        {/* Left Column - Text */}
        <div style={{ paddingRight: 'var(--space-md)' }}>
          <h1 className="hero-heading" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: 'var(--space-md)' }}>
            Hi, I'm Shashank, a multidisciplinary graphic designer based in New York.
          </h1>
          
          <div style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: 'var(--space-xl)' }}>
            <p style={{ marginBottom: '1rem' }}>
              I specialise in brand identity, print design, illustration, and social media design. I care deeply about intentional, feeling-first design that connects with people on a human level rather than just feeding algorithms.
            </p>
            <p style={{ marginBottom: '1rem' }}>
              My background in fine arts strongly informs my digital work, allowing me to blend strict grid systems with organic, hand-crafted textures. I believe the best design happens when intuition and logic are perfectly balanced.
            </p>
            <p>
              Over the last five years, I've collaborated with boutique wellness brands, independent publishers, and tech startups to find their distinct visual voice.
            </p>
          </div>

          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: 'var(--space-sm)' }}>
              What I do
            </h3>
            <ul style={{ display: 'flex', flexDirection: 'column' }}>
              {specialties.map((item, index) => (
                <li 
                  key={index} 
                  style={{ 
                    padding: '1rem 0',
                    borderTop: index === 0 ? '1px solid rgba(26,26,26,0.1)' : 'none',
                    borderBottom: '1px solid rgba(26,26,26,0.1)'
                  }}
                >
                  <strong style={{ display: 'block', fontSize: '1.1rem', fontWeight: 500, marginBottom: '0.25rem' }}>
                    {item.title}
                  </strong>
                  <span style={{ opacity: 0.7, fontSize: '0.95rem' }}>
                    {item.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Status Indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: 500 }}>
            <span 
              style={{ 
                display: 'inline-block',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: 'var(--status-available)'
              }}
            ></span>
            Currently available for freelance projects.
          </div>
        </div>

        {/* Right Column - Image */}
        <div style={{ marginTop: 'var(--space-md) /* Mobile adjustment */' }}>
          <div 
            style={{ 
              backgroundColor: '#E0DDD7', 
              aspectRatio: '3/4', 
              borderRadius: '4px',
              width: '100%',
              marginBottom: '1rem'
            }}
          ></div>
          <p style={{ fontStyle: 'italic', opacity: 0.7, fontSize: '0.95rem', margin: '0' }}>
            Currently seeking the perfect slice of pizza in the heart of NYC.
          </p>
        </div>

      </div>

      {/* Bottom Section - Clients */}
      <div style={{ marginTop: 'calc(var(--space-xl) * 1.5)', paddingTop: 'var(--space-lg)', borderTop: '1px solid rgba(26, 26, 26, 1)' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginBottom: 'var(--space-lg)' }}>
          Clients &amp; Collaborations
        </h3>
        
        <div className="grid grid-cols-2" style={{ gap: 'var(--space-md)', opacity: 0.8 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem 2rem', gridColumn: '1 / -1' }}>
            {clients.map((client, index) => (
              <div 
                key={index} 
                style={{ 
                  fontSize: '1.1rem',
                  padding: '1rem 0',
                  borderBottom: '1px solid rgba(26,26,26,0.1)'
                }}
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
