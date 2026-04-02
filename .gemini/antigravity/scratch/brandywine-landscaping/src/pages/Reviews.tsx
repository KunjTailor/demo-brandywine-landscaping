import React from 'react';
import { HeroSection } from '../components/ui/HeroSection';
import { Star } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: "Sarah Jenkins",
      location: "West Chester, PA",
      text: "Brandywine transformed our backyard from a muddy mess into a beautiful stone patio with a fire pit. The crew was respectful, clean, and finished exactly on schedule. Highly recommend the hardscaping team!"
    },
    {
      name: "Mike & Elena Rodriguez",
      location: "Downingtown, PA",
      text: "We hired them for a complete landscape redesign. They provided a detailed 3D mockup which was exactly what they installed. The plants are thriving and it completely changed our curb appeal."
    },
    {
      name: "David T.",
      location: "Exton, PA",
      text: "I've been using Brandywine for weekly mowing and seasonal cleanups for three years. They are reliable, the edging is always perfect, and I never have to worry about the lawn."
    },
    {
      name: "The Harrison Family",
      location: "Malvern, PA",
      text: "Built a large retaining wall due to drainage issues. They explained the engineering behind it clearly, handled the permits, and executed flawlessly. True professionals."
    }
  ];

  return (
    <div className="page-reviews">
      <HeroSection 
        height="small"
        title="Client Reviews"
        subtitle="Don't just take our word for it."
        image="/images/hero-maintenance.png"
      />

      <section className="section bg-secondary">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 className="section-title">Trusted by Your Neighbors</h2>
            <p className="section-subtitle">Read what homeowners in Chester County have to say about our landscape and hardscape services.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
            {reviews.map((review, idx) => (
              <div key={idx} style={{ backgroundColor: 'var(--color-bg)', padding: '2rem', borderRadius: 'var(--border-radius)', boxShadow: 'var(--box-shadow)', border: '1px solid var(--color-tertiary)' }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '1rem', color: '#F59E0B' }}>
                  <Star fill="currentColor" size={20} />
                  <Star fill="currentColor" size={20} />
                  <Star fill="currentColor" size={20} />
                  <Star fill="currentColor" size={20} />
                  <Star fill="currentColor" size={20} />
                </div>
                <p style={{ fontStyle: 'italic', marginBottom: '1.5rem' }}>"{review.text}"</p>
                <div>
                  <strong style={{ display: 'block', color: 'var(--color-text)' }}>{review.name}</strong>
                  <span style={{ fontSize: '0.9rem', color: 'var(--color-slate)' }}>{review.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
