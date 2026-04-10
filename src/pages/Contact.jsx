import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="container section">
      <SEO title="Contact" description="Get in touch for brand identity, print design, and multidisciplinary design collaborations." />
      <div className="grid grid-asymmetric">
        
        {/* Left Column - Intro */}
        <div style={{ paddingRight: 'var(--space-md)' }}>
          <h1 className="hero-heading" style={{ fontSize: 'clamp(3rem, 7vw, 5rem)' }}>
            Let's talk.
          </h1>
          <p className="text-large" style={{ marginTop: 'var(--space-md)', opacity: 0.9 }}>
            I am currently taking on new projects and collaborations. Whether you need a fresh brand identity for your startup, detailed print design, custom illustration commissions, or an ongoing social media design partner — I'd love to hear from you. 
          </p>
          <p style={{ fontSize: '1.1rem', opacity: 0.8, marginBottom: 'var(--space-xl)' }}>
            Please fill out the form with a brief overview of what you're looking for, including your ideal budget and timeline. I aim to respond to all inquiries within 48 hours. Let's make something great together.
          </p>
          
          <div style={{ marginTop: 'var(--space-md)', paddingTop: 'var(--space-lg)', borderTop: '1px solid rgba(26,26,26,0.1)' }}>
            <p style={{ marginBottom: '1rem', fontWeight: 500 }}>Prefer email?</p>
            <a href="mailto:hello@example.com" className="hover-fade" style={{ fontSize: '1.2rem', textDecoration: 'underline', textUnderlineOffset: '4px', display: 'block', marginBottom: 'var(--space-lg)' }}>
              hello@example.com
            </a>
            
            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
              <a href="#" className="hover-fade" style={{ fontWeight: 500, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Instagram &#8599;
              </a>
              <a href="#" className="hover-fade" style={{ fontWeight: 500, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Behance &#8599;
              </a>
            </div>
          </div>
        </div>

        {/* Right Column - Form */}
        <div style={{ paddingLeft: 'var(--space-md) /* Optional desktop breathing room */' }}>
          {isSubmitted ? (
            <div className="fade-in" style={{ padding: 'var(--space-xl) var(--space-md)', backgroundColor: '#FAFAF8', border: '1px solid rgba(26,26,26,0.1)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontStyle: 'italic', marginBottom: '1rem' }}>
                Thanks! I'll be in touch soon.
              </h3>
              <p style={{ opacity: 0.7 }}>
                Your message has been safely received. Looking forward to speaking with you.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)} 
                className="hover-fade" 
                style={{ background: 'none', border: 'none', textDecoration: 'underline', textUnderlineOffset: '4px', padding: 0, marginTop: '2rem', fontSize: '1rem', cursor: 'pointer', fontFamily: 'var(--font-body)' }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form fade-in" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name" className="form-label">Name</label>
                <input type="text" id="name" name="name" className="form-input" required placeholder="Jane Doe" />
              </div>
              
              <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="email" id="email" name="email" className="form-input" required placeholder="jane@example.com" />
              </div>
              
              <div className="form-group">
                <label htmlFor="projectType" className="form-label">Project Type</label>
                <select id="projectType" name="projectType" className="form-select" required>
                  <option value="" disabled selected>Select an option</option>
                  <option value="Brand Identity">Brand Identity</option>
                  <option value="Print Design">Print Design</option>
                  <option value="Illustration">Illustration</option>
                  <option value="Social Media">Social Media</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="budget" className="form-label">Budget Range</label>
                <select id="budget" name="budget" className="form-select" required>
                  <option value="" disabled selected>Select a range</option>
                  <option value="Under ₹50k">Under ₹50k</option>
                  <option value="₹50k–₹1L">₹50k–₹1L</option>
                  <option value="₹1L–₹3L">₹1L–₹3L</option>
                  <option value="₹3L+">₹3L+</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 'var(--space-sm)' }}>
                <label htmlFor="message" className="form-label">Message</label>
                <textarea id="message" name="message" className="form-textarea" required placeholder="Tell me a bit about your timeline, goals, and deliverables..."></textarea>
              </div>
              
              <button type="submit" className="btn-primary">
                Submit inquiry
              </button>
            </form>
          )}
        </div>
        
      </div>
    </div>
  );
}
