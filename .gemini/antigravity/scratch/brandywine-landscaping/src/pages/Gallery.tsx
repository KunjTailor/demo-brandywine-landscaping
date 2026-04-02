import React from 'react';
import { HeroSection } from '../components/ui/HeroSection';

export default function Gallery() {
  const images = [
    { src: "/images/hero-landscape.png", alt: "Lush landscape design", span: "row" },
    { src: "/images/hero-hardscape.png", alt: "Stone patio with fire pit", span: "col" },
    { src: "/images/hero-maintenance.png", alt: "Striped lawn maintenance", span: "" },
    // Reusing the images for demonstration layout purposes to create a nice grid
    { src: "/images/hero-hardscape.png", alt: "Hardscaping pathway", span: "row" },
    { src: "/images/hero-landscape.png", alt: "Backyard renovation", span: "" },
    { src: "/images/hero-maintenance.png", alt: "Precision edge work", span: "row col" }
  ];

  return (
    <div className="page-gallery">
      <HeroSection 
        height="small"
        title="Project Gallery"
        subtitle="Explore our recent transformations across Chester County."
        image="/images/hero-hardscape.png"
      />

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem', gridAutoRows: '300px' }}>
            {images.map((img, idx) => {
              let gridStyles = {};
              // A pseudo masonry effect for visual interest
              if (img.span.includes('row')) gridStyles = { ...gridStyles, gridRow: 'span 2' };
              if (img.span.includes('col')) gridStyles = { ...gridStyles, gridColumn: 'span 2' };

              return (
                <div key={idx} style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--border-radius)', ...gridStyles }}>
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                    onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', color: 'white', opacity: 0, transition: 'opacity 0.3s ease' }}
                       onMouseOver={(e) => (e.currentTarget.style.opacity = '1')}
                       onMouseOut={(e) => (e.currentTarget.style.opacity = '0')}>
                    <span style={{ fontWeight: 600 }}>{img.alt}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
