import { HeroSection } from '../components/ui/HeroSection';
import { Button } from '../components/ui/Button';
import { CheckCircle2, Leaf, Star, ShieldCheck } from 'lucide-react';
import './Home.css';

export default function Home() {
  return (
    <div className="page-home">
      <HeroSection
        eyebrow="Chester County, PA · Est. 2012"
        title="Elevate Your Outdoor Living"
        subtitle="Chester County's premier landscape design, hardscaping, and property maintenance experts since 2012."
        image="/images/hero-landscape.png"
        primaryCtaText="Request an Estimate"
        secondaryCtaText="View Our Work"
        secondaryCtaLink="/gallery"
      />

      <section className="section bg-secondary">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <Leaf className="feature-icon" size={32} />
              <h3>Custom Landscape Design</h3>
              <p>We craft tailored outdoor environments that blend seamlessly with your home's architecture.</p>
              <Button href="/services/landscape-design" variant="outline" className="feature-link">Learn More</Button>
            </div>
            <div className="feature-card">
              <Star className="feature-icon" size={32} />
              <h3>Premium Hardscaping</h3>
              <p>From elegant stone patios to robust retaining walls, built to last a lifetime.</p>
              <Button href="/services/hardscaping" variant="outline" className="feature-link">Learn More</Button>
            </div>
            <div className="feature-card">
              <ShieldCheck className="feature-icon" size={32} />
              <h3>Dependable Maintenance</h3>
              <p>Keep your property looking pristine year-round with our comprehensive care plans.</p>
              <Button href="/services/lawn-maintenance" variant="outline" className="feature-link">Learn More</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div className="split-content">
            <span className="eyebrow">Why Brandywine</span>
            <h2 className="section-title left">Why Homeowners Choose Brandywine</h2>
            <p>For over a decade, we've been transforming properties across Downingtown, West Chester, Exton, and Malvern.</p>
            <ul className="benefits-list">
              <li><CheckCircle2 className="benefit-icon" /> <strong>Uncompromising Quality:</strong> We use only premium materials and proven installation techniques.</li>
              <li><CheckCircle2 className="benefit-icon" /> <strong>Local Expertise:</strong> Deep understanding of Chester County soil, climate, and native plants.</li>
              <li><CheckCircle2 className="benefit-icon" /> <strong>Reliable Communication:</strong> We answer the phone, show up on time, and keep you informed.</li>
            </ul>
            <Button href="/about" variant="primary">Read Our Story</Button>
          </div>
          <div className="split-image">
            <img src="/images/hero-hardscape.png" alt="Beautiful stone patio with fire pit" className="rounded-image shadow" />
          </div>
        </div>
      </section>

      <section className="section bg-primary text-white">
        <div className="container text-center split-cta">
          <span className="eyebrow centered">Get Started</span>
          <h2>Ready to Transform Your Property?</h2>
          <p>Schedule a consultation with our design experts today and get a detailed, transparent estimate.</p>
          <div className="cta-buttons">
            <Button href="/contact" variant="secondary">Request an Estimate</Button>
            <Button href="tel:610-555-0199" variant="outline" className="btn-outline-white">Call 610-555-0199</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
