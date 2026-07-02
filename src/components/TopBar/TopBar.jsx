import React from 'react';
import { 
  FaPhoneAlt, 
  FaAmbulance, 
  FaEnvelope, 
  FaClock, 
  FaGlobe, 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaInstagram 
} from 'react-icons/fa';
import './TopBar.css';

export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="container top-bar-container">
        <div className="top-bar-left">
          <div className="top-bar-item emergency-tag">
            <FaAmbulance className="top-bar-icon pulse-emergency" />
            <span>24/7 Ambulance:</span>
            <a href="tel:+18005550100" aria-label="Call ambulance hotline">+1 (800) 555-0100</a>
          </div>
          <div className="top-bar-item">
            <FaPhoneAlt className="top-bar-icon" />
            <span>Emergency Helpline:</span>
            <a href="tel:+18005550199" aria-label="Call emergency helpline">+1 (800) 555-0199</a>
          </div>
          <div className="top-bar-item email">
            <FaEnvelope className="top-bar-icon" />
            <a href="mailto:emergency@auracare.com" aria-label="Send email to emergency department">emergency@auracare.com</a>
          </div>
        </div>
        
        <div className="top-bar-right">
          <div className="top-bar-item hours">
            <FaClock className="top-bar-icon" />
            <span>OPD: 8:00 AM - 8:00 PM</span>
          </div>
          <div className="top-bar-item">
            <FaGlobe className="top-bar-icon" />
            <select className="lang-select" aria-label="Change language" defaultValue="en">
              <option value="en">English (US)</option>
              <option value="es">Español</option>
              <option value="ar">العربية</option>
            </select>
          </div>
          <div className="social-links">
            <a href="#" className="social-link" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" className="social-link" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" className="social-link" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="#" className="social-link" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
