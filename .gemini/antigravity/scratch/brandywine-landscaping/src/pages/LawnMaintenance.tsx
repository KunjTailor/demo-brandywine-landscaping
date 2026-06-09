import { useState } from 'react';
import { HeroSection } from '../components/ui/HeroSection';
import { Button } from '../components/ui/Button';
import { ChevronDown } from 'lucide-react';
import './ServicePage.css';

export default function LawnMaintenance() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Do you offer weekly or bi-weekly mowing?",
      a: "During the peak growing season (Spring and early Summer), we highly recommend and provide weekly mowing. As growth slows down in late Summer, we can adjust frequencies based on your lawn's specific needs."
    },
    {
      q: "Are fertilization and weed control included?",
      a: "We offer comprehensive turf management packages that include tailored fertilization, pre-emergent weed control, and aeration. These can be added to your standard mowing contract."
    },
    {
      q: "Do you do fall leaf cleanups?",
      a: "Yes! Our Fall cleanup services aggressively remove leaves to prevent turf disease over the winter, usually executed in a few passes in November and December."
    }
  ];

  return (
    <div className="page-service-detail">
      <HeroSection
        height="medium"
        eyebrow="Lawn & Property Care"
        title="Comprehensive Lawn Maintenance"
        subtitle="Meticulous turf care and property maintenance services."
        image="/images/hero-maintenance.png"
        primaryCtaText="Get a Maintenance Quote"
      />

      <section className="section service-detail-section">
        <div className="container">
          <div className="service-intro">
            <h2>Worry-Free Property Care</h2>
            <p>
              Your weekends are valuable. Spend them enjoying your yard rather than working in it. 
              Our professional maintenance crews treat your property with the utmost respect, ensuring 
              perfect stripes, crisp edges, and a healthy, vibrant lawn.
            </p>
          </div>

          <div className="service-benefits">
            <div className="benefit-card">
              <h3>Precision Mowing</h3>
              <p>Our blades are sharpened regularly. We alternate mowing patterns weekly to prevent ruts and encourage upright turf growth.</p>
            </div>
            <div className="benefit-card">
              <h3>Edging & Trimming</h3>
              <p>The difference is in the details. We provide crisp, deep trench edging along all walkways, driveways, and garden beds.</p>
            </div>
            <div className="benefit-card">
              <h3>Seasonal Cleanups</h3>
              <p>Start the year fresh with a Spring cleanup (mulch, pruning) and protect your lawn with an aggressive Fall leaf removal process.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-secondary">
        <div className="container service-faq">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((faq, idx) => (
              <div className={`faq-item ${openFaq === idx ? 'open' : ''}`} key={idx}>
                <div className="faq-question" onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                  <span>{faq.q}</span>
                  <ChevronDown className="faq-icon" size={20} />
                </div>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-primary text-white text-center">
        <div className="container">
          <h2>Take back your weekends</h2>
          <p style={{marginBottom: "2rem"}}>Let us handle the heavy lifting. Get a quick, transparent quote for the season.</p>
          <Button href="/contact" variant="secondary">Request a Quote</Button>
        </div>
      </section>
    </div>
  );
}
