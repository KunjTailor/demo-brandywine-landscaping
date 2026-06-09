import { HeroSection } from '../components/ui/HeroSection';
import './Gallery.css';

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
        eyebrow="Our Work"
        title="Project Gallery"
        subtitle="Explore our recent transformations across Chester County."
        image="/images/hero-hardscape.png"
      />

      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {images.map((img, idx) => {
              const spanClass = `${img.span.includes('row') ? ' span-row' : ''}${img.span.includes('col') ? ' span-col' : ''}`;
              return (
                <figure key={idx} className={`gallery-item${spanClass}`}>
                  <img src={img.src} alt={img.alt} loading="lazy" />
                  <figcaption className="gallery-caption">{img.alt}</figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
