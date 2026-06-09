import { Button } from './Button';
import './HeroSection.css';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  image: string;
  eyebrow?: string;
  primaryCtaText?: string;
  primaryCtaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  height?: 'full' | 'medium' | 'small';
}

export function HeroSection({
  title,
  subtitle,
  image,
  eyebrow,
  primaryCtaText = "Get a Free Estimate",
  primaryCtaLink = "/contact",
  secondaryCtaText,
  secondaryCtaLink,
  height = 'full'
}: HeroSectionProps) {
  return (
    <section className={`hero hero-${height}`}>
      <div className="hero-background">
        <img src={image} alt="" aria-hidden="true" />
        <div className="hero-overlay"></div>
      </div>
      <div className="container hero-content">
        {eyebrow && <span className="eyebrow centered hero-eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        <p className="hero-subtitle">{subtitle}</p>
        <div className="hero-actions">
          <Button href={primaryCtaLink} variant="primary">{primaryCtaText}</Button>
          {secondaryCtaText && secondaryCtaLink && (
            <Button href={secondaryCtaLink} variant="secondary">{secondaryCtaText}</Button>
          )}
        </div>
      </div>
    </section>
  );
}
