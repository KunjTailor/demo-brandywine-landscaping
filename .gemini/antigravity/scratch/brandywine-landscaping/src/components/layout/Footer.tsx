import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">🌿</span>
              <span className="logo-text">Brandywine<br/><span>Landscaping & Hardscaping</span></span>
            </Link>
            <p className="footer-desc">
              Chester County's trusted partner for premium landscape design, hardscaping, and property maintenance since 2012.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services Overview</Link></li>
              <li><Link to="/gallery">Project Gallery</Link></li>
              <li><Link to="/reviews">Reviews</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Our Services</h3>
            <ul>
              <li><Link to="/services/landscape-design">Landscape Design</Link></li>
              <li><Link to="/services/hardscaping">Patios & Hardscaping</Link></li>
              <li><Link to="/services/lawn-maintenance">Lawn Maintenance</Link></li>
              <li><Link to="/services/landscape-design">Planting & Bed Care</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <ul>
              <li>
                <Phone size={16} />
                <a href="tel:610-555-0199">610-555-0199</a>
              </li>
              <li>
                <Mail size={16} />
                <a href="mailto:info@brandywinelandscaping.com">info@brandywinelandscaping.com</a>
              </li>
              <li>
                <MapPin size={16} />
                <span>
                  <strong>Office:</strong><br/>
                  123 Brandywine Dr<br/>
                  Downingtown, PA 19335
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Brandywine Landscaping & Hardscaping. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/service-areas">Service Areas</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
