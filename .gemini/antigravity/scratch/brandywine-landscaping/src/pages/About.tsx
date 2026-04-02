import React from 'react';
import { HeroSection } from '../components/ui/HeroSection';
import { Button } from '../components/ui/Button';

export default function About() {
  return (
    <div className="page-about">
      <HeroSection 
        height="small"
        title="About Brandywine"
        subtitle="Rooted in Chester County Since 2012"
        image="/images/hero-landscape.png"
      />

      <section className="section">
        <div className="container split-layout">
          <div className="split-content">
            <h2 className="section-title left">Our Story</h2>
            <p>
              Brandywine Landscaping & Hardscaping began in the back of a single pickup truck with a push mower 
              and a commitment to doing things right the first time. Over the last decade, we've grown into 
              one of Chester County's most trusted full-service landscaping companies.
            </p>
            <p>
              Our founder, Mark Davis, realized early on that homeowners didn't just want their grass cut—they wanted 
              a dependable partner who would treat their property with respect, answer the phone when they called, 
              and deliver uncompromising quality on complex design projects.
            </p>
            <p>
              Today, we employ a team of seasoned landscape designers, stonemasons, and turf experts. 
              We are incredibly proud to have built outdoor sanctuaries for hundreds of families in Downingtown, 
              West Chester, and beyond.
            </p>
          </div>
          <div className="split-image">
            <img src="/images/hero-maintenance.png" alt="Our team maintaining a property" className="rounded-image shadow" />
          </div>
        </div>
      </section>

      <section className="section bg-secondary">
        <div className="container text-center">
          <h2 className="section-title">Our Core Values</h2>
          <div className="features-grid" style={{ marginTop: '2rem' }}>
            <div className="feature-card">
              <h3>Integrity First</h3>
              <p>We don't cut corners on materials or base preparation. We build things to last a lifetime, even where you can't see it.</p>
            </div>
            <div className="feature-card">
              <h3>Clear Communication</h3>
              <p>We provide transparent estimates, stick to timelines, and keep you updated every step of the way.</p>
            </div>
            <div className="feature-card">
              <h3>Local Expertise</h3>
              <p>We know Pennsylvania soil, weather, and native plant life. Our designs are built to thrive in our specific climate.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-primary text-white text-center">
        <div className="container">
          <h2>Work with a team you can trust.</h2>
          <p style={{marginBottom: "2rem"}}>Experience the Brandywine difference on your next outdoor project.</p>
          <Button href="/contact" variant="secondary">Contact Us</Button>
        </div>
      </section>
    </div>
  );
}
