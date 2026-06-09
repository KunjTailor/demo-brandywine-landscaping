import { HeroSection } from '../components/ui/HeroSection';
import { Button } from '../components/ui/Button';
import { MapPin } from 'lucide-react';
import './ServiceAreas.css';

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
        eyebrow="Service Areas"
        title="Areas We Serve"
        subtitle="Proudly providing top-tier landscaping to Chester County."
        image="/images/hero-landscape.png"
      />

      <section className="section">
        <div className="container">
          <div className="areas-wrap">
            <h2 className="section-title left">Local Experts, Local Commitment</h2>
            <p className="section-subtitle areas-intro">
              Brandywine Landscaping &amp; Hardscaping is locally owned and operated right here in Chester County.
              We understand the local climate, soil conditions, and municipal codes, ensuring your project is
              built right the first time.
            </p>

            <div className="areas-list">
              {areas.map((area, idx) => (
                <div key={idx} className="area-card">
                  <span className="area-card-icon" aria-hidden="true"><MapPin size={22} /></span>
                  <div>
                    <h3>{area.name}</h3>
                    <p>{area.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="areas-cta">
              <h3>Don't see your town?</h3>
              <p>We frequently work in neighboring areas. Contact us to see if we can accommodate your project.</p>
              <Button href="/contact" variant="secondary">Contact Us</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
