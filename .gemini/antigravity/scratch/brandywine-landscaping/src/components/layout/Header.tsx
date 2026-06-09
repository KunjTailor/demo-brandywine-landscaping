import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '../ui/Button';
import './Header.css';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🌿</span>
          <span className="logo-text">Brandywine<br/><span>Landscaping & Hardscaping</span></span>
        </Link>

        <nav className={`desktop-nav`}>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About</Link>
          <div className="dropdown">
            <Link to="/services" className={location.pathname.startsWith('/services') ? 'active' : ''}>Services</Link>
            <div className="dropdown-menu">
              <Link to="/services/landscape-design">Landscape Design</Link>
              <Link to="/services/hardscaping">Hardscaping</Link>
              <Link to="/services/lawn-maintenance">Lawn Maintenance</Link>
            </div>
          </div>
          <Link to="/gallery" className={location.pathname === '/gallery' ? 'active' : ''}>Gallery</Link>
          <Link to="/reviews" className={location.pathname === '/reviews' ? 'active' : ''}>Reviews</Link>
          <Link to="/service-areas" className={location.pathname === '/service-areas' ? 'active' : ''}>Service Areas</Link>
        </nav>

        <div className="header-actions">
          <a href="tel:610-555-0199" className="header-phone">
            <Phone size={18} />
            610-555-0199
          </a>
          <Button href="/contact" variant="primary" className="header-cta">Get an Estimate</Button>
          
          <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile Menu */}
      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-content">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">All Services</Link>
          <Link to="/services/landscape-design" className="mobile-sublink">- Landscape Design</Link>
          <Link to="/services/hardscaping" className="mobile-sublink">- Hardscaping</Link>
          <Link to="/services/lawn-maintenance" className="mobile-sublink">- Lawn Maintenance</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/service-areas">Service Areas</Link>
          <Link to="/contact">Contact</Link>
          
          <div className="mobile-nav-footer">
            <a href="tel:610-555-0199" className="mobile-phone">
              <Phone size={18} /> Call Us: 610-555-0199
            </a>
            <Button href="/contact" variant="primary">Get a Free Estimate</Button>
          </div>
        </div>
      </div>
    </>
  );
}
