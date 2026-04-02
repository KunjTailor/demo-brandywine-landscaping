import React from 'react';
import { HeroSection } from '../components/ui/HeroSection';
import { Button } from '../components/ui/Button';
import './ServicesOverview.css';

export default function ServicesOverview() {
  const services = [
    {
      id: "landscape-design",
      title: "Landscape Design & Installation",
      desc: "Transform your outdoor space with custom 3D landscape designs, professional planting, and premium material selection tailored to your home's unique topography.",
      img: "/images/hero-landscape.png",
      link: "/services/landscape-design"
    },
    {
      id: "hardscaping",
      title: "Custom Hardscaping",
      desc: "Build lasting outdoor living areas. We specialize in natural stone patios, retaining walls, walkways, and built-in fire pits designed for durability and elegance.",
      img: "/images/hero-hardscape.png",
      link: "/services/hardscaping"
    },
    {
      id: "lawn-maintenance",
      title: "Comprehensive Lawn Care",
      desc: "Keep your property pristine year-round. Our plans include precision mowing, edging, seasonal cleanups, and tailored turf management.",
      img: "/images/hero-maintenance.png",
      link: "/services/lawn-maintenance"
    }
  ];

  return (
    <div className="page-services">
      <HeroSection 
        height="medium"
        title="Our Services"
        subtitle="Professional landscaping and hardscaping tailored to your property."
        image="/images/hero-landscape.png"
        primaryCtaText="Get a Free Estimate"
        primaryCtaLink="/contact"
      />

      <section className="section">
        <div className="container">
          <h2 className="section-title">Comprehensive Outdoor Solutions</h2>
          <p className="section-subtitle">
            At Brandywine Landscaping & Hardscaping, we believe your outdoor space should be a natural extension of your home. 
            We offer full-service solutions from concept to completion.
          </p>

          <div className="services-grid">
            {services.map((service, idx) => (
              <div className={`service-row ${idx % 2 === 1 ? 'reverse' : ''}`} key={service.id}>
                <div className="service-row-image">
                  <img src={service.img} alt={service.title} className="rounded-image shadow" />
                </div>
                <div className="service-row-content">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <ul className="service-feature-list">
                    <li>✓ Custom planning & strategy</li>
                    <li>✓ Premium localized materials</li>
                    <li>✓ Professional installation</li>
                  </ul>
                  <Button href={service.link} variant="primary">Explore {service.title.split(' ')[0]}</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-secondary text-center">
        <div className="container">
          <h2>Not sure what you need?</h2>
          <p className="section-subtitle" style={{marginTop: "1rem"}}>Our experts can assess your property and provide a no-obligation consultation.</p>
          <Button href="/contact" variant="primary">Schedule a Consultation</Button>
        </div>
      </section>
    </div>
  );
}
