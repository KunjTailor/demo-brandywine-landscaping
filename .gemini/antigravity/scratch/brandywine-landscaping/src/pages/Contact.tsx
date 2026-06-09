import React, { useState } from 'react';
import { HeroSection } from '../components/ui/HeroSection';
import { Button } from '../components/ui/Button';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    setTimeout(() => {
      setFormStatus("success");
    }, 1000);
  };

  return (
    <div className="page-contact">
      <HeroSection
        height="small"
        eyebrow="Get In Touch"
        title="Contact Us"
        subtitle="Let's start discussing your project."
        image="/images/hero-hardscape.png"
      />

      <section className="section">
        <div className="container contact-grid">
          
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p className="response-note">We aim to respond to all inquiries within 24 business hours.</p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon"><Phone size={24} /></div>
                <div>
                  <strong>Phone</strong>
                  <p><a href="tel:610-555-0199">610-555-0199</a></p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Mail size={24} /></div>
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:info@brandywinelandscaping.com">info@brandywinelandscaping.com</a></p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><MapPin size={24} /></div>
                <div>
                  <strong>Office Location</strong>
                  <p>123 Brandywine Dr<br/>Downingtown, PA 19335</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Clock size={24} /></div>
                <div>
                  <strong>Business Hours</strong>
                  <p>Mon - Fri: 7:00 AM - 6:00 PM<br/>Sat: By Appointment<br/>Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <div className="contact-form-card">
              {formStatus === "success" ? (
                <div className="form-success">
                  <h3 style={{ color: 'var(--color-primary)' }}>Request Received!</h3>
                  <p>Thank you for reaching out. A member of our team will call you within 1 business day to discuss your project.</p>
                  <Button onClick={() => setFormStatus("idle")} variant="outline">Send Another Message</Button>
                </div>
              ) : (
                <>
                  <h3>Request an Estimate</h3>
                  <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input type="text" id="name" required placeholder="John Doe" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input type="tel" id="phone" required placeholder="(610) 555-0199" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input type="email" id="email" placeholder="john@example.com" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="service">Service of Interest *</label>
                      <select id="service" required>
                        <option value="">Select a service...</option>
                        <option value="landscape">Landscape Design</option>
                        <option value="hardscape">Patio / Hardscaping</option>
                        <option value="maintenance">Lawn Maintenance</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="message">Project Details</label>
                      <textarea id="message" rows={4} placeholder="Tell us a bit about what you're looking for..."></textarea>
                    </div>
                    <Button type="submit" variant="primary" className="submit-btn" onClick={() => {}}>{formStatus === "submitting" ? "Sending..." : "Submit Request"}</Button>
                  </form>
                </>
              )}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
