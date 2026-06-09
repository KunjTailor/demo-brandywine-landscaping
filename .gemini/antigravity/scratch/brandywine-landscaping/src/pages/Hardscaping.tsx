import { useState } from 'react';
import { HeroSection } from '../components/ui/HeroSection';
import { Button } from '../components/ui/Button';
import { ChevronDown } from 'lucide-react';
import './ServicePage.css';

export default function Hardscaping() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "What materials do you use for patios?",
      a: "Depending on your budget and desired look, we work with flagstone, bluestone, interlocking concrete pavers, and brick. We source high-quality materials from trusted local suppliers."
    },
    {
      q: "How long does a typical patio installation take?",
      a: "A standard 400 sq. ft. patio usually takes our crews 5 to 7 days, weather permitting. Complex projects with walls and integrated lighting will take a bit longer."
    },
    {
      q: "Do you handle the necessary permits?",
      a: "Yes. For structural elements like large retaining walls or extensive patio networks, we handle the local permitting process with your township in Chester County."
    }
  ];

  return (
    <div className="page-service-detail">
      <HeroSection
        height="medium"
        eyebrow="Hardscaping"
        title="Custom Hardscaping"
        subtitle="Structural elegance meets outdoor durability."
        image="/images/hero-hardscape.png"
        primaryCtaText="Request a Hardscape Estimate"
      />

      <section className="section service-detail-section">
        <div className="container">
          <div className="service-intro">
            <h2>Patios, Walkways, and Outdoor Living</h2>
            <p>
              Hardscaping forms the structural backbone of your outdoor living area. A properly designed 
              and installed patio or walkway brings order to the landscape, creating distinct areas for 
              entertaining, dining, and relaxing.
            </p>
          </div>

          <div className="service-benefits">
            <div className="benefit-card">
              <h3>Built to Last</h3>
              <p>We use deep, properly compacted base layers and premium joint sands to prevent shifting and settling, even through tough Pennsylvania winters.</p>
            </div>
            <div className="benefit-card">
              <h3>Retaining & Seating Walls</h3>
              <p>Turn sloped, unusable yards into terraced masterpieces while adding built-in seating for large gatherings.</p>
            </div>
            <div className="benefit-card">
              <h3>Fire Pits & Features</h3>
              <p>Extend your outdoor season into the chilly autumn months with custom wood-burning or gas fire pits built safely into your patio.</p>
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
          <h2>Expand Your Home's Footprint</h2>
          <p style={{marginBottom: "2rem"}}>Contact us to discuss materials, timelines, and budgets for your hardscaping project.</p>
          <Button href="/contact" variant="secondary">Get an Estimate</Button>
        </div>
      </section>
    </div>
  );
}
