import { useState } from 'react';
import { HeroSection } from '../components/ui/HeroSection';
import { Button } from '../components/ui/Button';
import { ChevronDown } from 'lucide-react';
import './ServicePage.css';

export default function LandscapeDesign() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is included in a landscape design consultation?",
      a: "Our consultation includes an on-site evaluation, discussing your vision, taking measurements, assessing soil and light conditions, and understanding your budget to provide a realistic roadmap."
    },
    {
      q: "Do you provide 3D renderings?",
      a: "Yes, for larger projects, we offer 3D conceptual renderings so you can visualize exactly how your new landscape will look before any ground is broken."
    },
    {
      q: "Are you familiar with native Pennsylvania plants?",
      a: "Absolutely. We heavily rely on native Chester County plants because they are hardier, require less maintenance, and thrive in our local climate."
    }
  ];

  return (
    <div className="page-service-detail">
      <HeroSection
        height="medium"
        eyebrow="Landscape Design"
        title="Landscape Design & Installation"
        subtitle="Custom, lush environments designed specifically for your home's architecture."
        image="/images/hero-landscape.png"
        primaryCtaText="Request a Design Consultation"
      />

      <section className="section service-detail-section">
        <div className="container">
          <div className="service-intro">
            <h2>Transforming Blank Canvases into Natural masterpieces</h2>
            <p>
              Your yard is more than just grass and dirt—it's an opportunity to extend your living space outdoors. 
              Our landscape design process focuses on understanding your lifestyle, balancing colors and textures, 
              and creating sustainable ecosystems that grow more beautiful every year.
            </p>
          </div>

          <div className="service-benefits">
            <div className="benefit-card">
              <h3>Tailored to You</h3>
              <p>We don't do cookie-cutter. Every plant, shrub, and tree is selected specifically for your soil, sunlight, and aesthetic preferences.</p>
            </div>
            <div className="benefit-card">
              <h3>Year-Round Visual Interest</h3>
              <p>We design with the seasons in mind, ensuring your property looks vibrant in spring, lush in summer, and structurally beautiful in winter.</p>
            </div>
            <div className="benefit-card">
              <h3>Professional Installation</h3>
              <p>Our experienced crews use proper soil amendments, planting depths, and mulching techniques to guarantee long-term root health.</p>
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
          <h2>Ready to reinvent your yard?</h2>
          <p style={{marginBottom: "2rem"}}>Let's sit down and discuss your vision. Proudly serving West Chester, downingtown, and Exton.</p>
          <Button href="/contact" variant="secondary">Start Your Project</Button>
        </div>
      </section>
    </div>
  );
}
