import React, { useState } from 'react';
import { 
  FaHeartbeat, 
  FaChevronRight, 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaInstagram, 
  FaMapMarkerAlt, 
  FaEnvelopeOpen 
} from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    alert(`Thank you! ${email} has been subscribed to AuraCare health bulletin.`);
    setEmail('');
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const navbarOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer id="footer" className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          
          {/* Col 1: About */}
          <div className="footer-col">
            <div className="footer-logo">
              <div className="logo-icon animate-heartbeat">
                <FaHeartbeat />
              </div>
              <span>AuraCare</span>
            </div>
            <p className="footer-about-text">
              JCI accredited smart medical campus delivering world-class surgery, diagnostics, and patient hospitality with empathetic commitment.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="footer-col">
            <h3 className="footer-title">Quick Links</h3>
            <nav className="footer-links" aria-label="Footer Quick Links">
              <a href="#home" className="footer-link" onClick={(e) => handleLinkClick(e, '#home')}><FaChevronRight /> Home</a>
              <a href="#about" className="footer-link" onClick={(e) => handleLinkClick(e, '#about')}><FaChevronRight /> About Us</a>
              <a href="#doctors" className="footer-link" onClick={(e) => handleLinkClick(e, '#doctors')}><FaChevronRight /> Consult Doctors</a>
              <a href="#packages" className="footer-link" onClick={(e) => handleLinkClick(e, '#packages')}><FaChevronRight /> Health Packages</a>
              <a href="#faq" className="footer-link" onClick={(e) => handleLinkClick(e, '#faq')}><FaChevronRight /> Careers (FAQ)</a>
            </nav>
          </div>

          {/* Col 3: Departments */}
          <div className="footer-col">
            <h3 className="footer-title">Departments</h3>
            <nav className="footer-links" aria-label="Footer Departments Links">
              <a href="#departments" className="footer-link" onClick={(e) => handleLinkClick(e, '#departments')}><FaChevronRight /> Cardiology</a>
              <a href="#departments" className="footer-link" onClick={(e) => handleLinkClick(e, '#departments')}><FaChevronRight /> Neurology</a>
              <a href="#departments" className="footer-link" onClick={(e) => handleLinkClick(e, '#departments')}><FaChevronRight /> Orthopaedics</a>
              <a href="#departments" className="footer-link" onClick={(e) => handleLinkClick(e, '#departments')}><FaChevronRight /> Oncology Care</a>
              <a href="#departments" className="footer-link" onClick={(e) => handleLinkClick(e, '#departments')}><FaChevronRight /> Critical Care</a>
            </nav>
          </div>

          {/* Col 4: Newsletter & Map */}
          <div className="footer-col">
            <h3 className="footer-title">Get Health Bulletins</h3>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input 
                type="email" 
                className="newsletter-input" 
                placeholder="Enter email address" 
                required
                aria-label="Email address for newsletter"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">Join</button>
            </form>

            <h3 className="footer-title" style={{ marginTop: '0.5rem' }}>Our Location</h3>
            <div 
              className="footer-map-mockup"
              onClick={() => window.open('https://maps.google.com?q=Mayo+Clinic+Rochester', '_blank')}
              role="button"
              aria-label="View hospital location on Google Maps"
            >
              <div className="footer-map-bg"></div>
              <FaMapMarkerAlt />
              <span>AuraCare Campus, Rochester</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} AuraCare Medical Center. All rights reserved. JCI Gold Certified Institution.</p>
          <div className="footer-socials">
            <a href="#" className="footer-social-btn" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" className="footer-social-btn" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" className="footer-social-btn" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="#" className="footer-social-btn" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
