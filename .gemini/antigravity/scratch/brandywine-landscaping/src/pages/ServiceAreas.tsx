import React from 'react';
import { HeroSection } from '../components/ui/HeroSection';
import { Button } from '../components/ui/Button';

export default function ServiceAreas() {
  const areas = [
    { name: 'Downingtown, PA', description: 'Our home base. We provide full-service design, build, and maintenance to residents right here in Downingtown.' },
    { name: 'West Chester, PA', description: 'From historic borough homes to sprawling estates in the surrounding townships, we handle West Chester\'s finest landscapes.' },
    { name: 'Exton, PA', description: 'Serving the growing communities and established neighborhoods of Exton with premium patios and lawn care.' },
    { name: 'Malvern, PA', description: 'Expert hardscaping and landscape architecture for Malvern properties, increasing curb appeal and usability.' },
    { name: 'Chester Springs, PA', description: 'We understand the unique terrain of Chester Springs, building retaining walls and planting native screens.' }
  ];

  return (
    <div className="page-service-areas">
      <HeroSection 
        height="small"
        title="Areas We Serve"
        subtitle="Proudly providing top-tier landscaping to Chester County."
        image="/images/hero-landscape.png"
      />

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 className="section-title left">Local Experts, Local Commitment</h2>
            <p className="section-subtitle" style={{ textAlign: 'left', marginLeft: 0 }}>
              Brandywine Landscaping & Hardscaping is locally owned and operated right here in Chester County. 
              We understand the local climate, soil conditions, and municipal codes, ensuring your project is 
              built right the first time.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '3rem' }}>
              {areas.map((area, idx) => (
                <div key={idx} style={{ padding: '2rem', backgroundColor: 'var(--color-secondary)', borderRadius: 'var(--border-radius)', borderLeft: '4px solid var(--color-primary)' }}>
                  <h3 style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>{area.name}</h3>
                  <p style={{ margin: 0 }}>{area.description}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '4rem', padding: '3rem', backgroundColor: 'var(--color-primary)', color: 'var(--color-white)', borderRadius: 'var(--border-radius)', textAlign: 'center' }}>
              <h3 style={{ color: 'var(--color-white)', marginBottom: '1rem' }}>Don't see your town?</h3>
              <p style={{ marginBottom: '2rem' }}>We frequently work in neighboring areas. Contact us to see if we can accommodate your project.</p>
              <Button href="/contact" variant="secondary">Contact Us</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
