import React from 'react';
import { motion } from 'framer-motion';
import { FaAmbulance, FaPhoneAlt, FaMapMarkerAlt, FaBed, FaClock, FaUserMd } from 'react-icons/fa';
import './EmergencyCTA.css';

export default function EmergencyCTA() {
  return (
    <section className="em-section" aria-label="Emergency Trauma Helpline">
      <div className="container em-container">
        
        {/* Left Side: Title and Buttons */}
        <motion.div 
          className="em-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="em-badge">
            <FaAmbulance className="animate-heartbeat" />
            <span>Critical Trauma Center</span>
          </div>
          <h2 className="em-title">Level-1 Trauma & Emergency Hotline</h2>
          <p className="em-desc">
            Our trauma center operates round-the-clock with on-duty anesthesiologists, cardiologists, and neurosurgeons. Average dispatch time for our smart ambulance fleet is under 3 minutes.
          </p>
          <div className="em-cta-box">
            <a href="tel:+18005550199" className="btn em-phone-btn pulse-emergency">
              <FaPhoneAlt /> Call +1 (800) 555-0199
            </a>
            <button className="btn em-track-btn" onClick={() => alert("Simulating GPS location tracking. Ambulance dispatched and 1.8 miles away!")}>
              <FaMapMarkerAlt /> Track Ambulance GPS
            </button>
          </div>
        </motion.div>

        {/* Right Side: Key Stats */}
        <motion.div 
          className="em-stats-grid"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="em-stat-card">
            <FaClock className="em-stat-icon" aria-hidden="true" />
            <div className="em-stat-val">&lt; 180s</div>
            <div className="em-stat-lbl">Dispatch Speed</div>
          </div>
          <div className="em-stat-card">
            <FaBed className="em-stat-icon" aria-hidden="true" />
            <div className="em-stat-val">15 Beds</div>
            <div className="em-stat-lbl">ICU Vacancy</div>
          </div>
          <div className="em-stat-card">
            <FaAmbulance className="em-stat-icon" aria-hidden="true" />
            <div className="em-stat-val">24 Active</div>
            <div className="em-stat-lbl">Smart Fleets</div>
          </div>
          <div className="em-stat-card">
            <FaUserMd className="em-stat-icon" aria-hidden="true" />
            <div className="em-stat-val">6 Surgeons</div>
            <div className="em-stat-lbl">On-Duty Tonight</div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
