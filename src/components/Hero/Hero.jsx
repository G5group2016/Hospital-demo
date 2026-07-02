import React from 'react';
import { motion } from 'framer-motion';
import { FaUserMd, FaHeartbeat, FaPhoneAlt, FaCalendarAlt, FaAward, FaHospitalSymbol } from 'react-icons/fa';
import heroDoctor from '../../assets/hero_doctor.png';
import './Hero.css';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 20 }
    }
  };

  const imageVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  const handleSmoothScroll = (e, targetId) => {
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
    <section id="home" className="hero-section" aria-label="Welcome to AuraCare">
      <div className="container hero-container">
        {/* Hero Left Content */}
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-tag" variants={itemVariants}>
            <span className="hero-tag-pulse"></span>
            <span>JCI Accredited Smart Medical Facility</span>
          </motion.div>
          
          <motion.h1 className="hero-title" variants={itemVariants}>
            Exceptional Care. <br />
            <span>Advanced Medicine.</span> <br />
            Trusted Results.
          </motion.h1>
          
          <motion.p className="hero-desc" variants={itemVariants}>
            Experience world-class healthcare driven by compassionate clinicians, breakthrough clinical research, and the latest robotic medical technologies. Your health and safety remain our absolute highest priority.
          </motion.p>
          
          <motion.div className="hero-buttons" variants={itemVariants}>
            <a 
              href="#appointment" 
              className="btn btn-primary" 
              onClick={(e) => handleSmoothScroll(e, '#appointment')}
            >
              <FaCalendarAlt /> Book Appointment
            </a>
            <a 
              href="#doctors" 
              className="btn btn-secondary" 
              onClick={(e) => handleSmoothScroll(e, '#doctors')}
            >
              <FaUserMd /> Find Consultant
            </a>
            <a 
              href="tel:+18005550199" 
              className="btn btn-outline"
              style={{ borderColor: 'var(--emergency)', color: 'var(--emergency)' }}
            >
              <FaPhoneAlt /> Trauma Helpline
            </a>
          </motion.div>
          
          {/* Bottom Floating Info List */}
          <motion.div className="hero-features" variants={itemVariants}>
            <div className="hero-feature-item">
              <div className="hero-feature-icon">
                <FaHospitalSymbol />
              </div>
              <div className="hero-feature-text">
                <h4>750+ Beds</h4>
                <p>Level-1 ICU Facilities</p>
              </div>
            </div>
            <div className="hero-feature-item">
              <div className="hero-feature-icon">
                <FaAward />
              </div>
              <div className="hero-feature-text">
                <h4>Accredited Care</h4>
                <p>Top Global Standards</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Hero Right Images */}
        <motion.div 
          className="hero-image-wrapper"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="hero-img-bg-circle"></div>
          
          <img 
            src={heroDoctor} 
            alt="Expert medical practitioners smiling at AuraCare premium health center" 
            className="hero-image"
          />

          {/* Floating Widget 1 */}
          <motion.div 
            className="floating-widget floating-widget-1"
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <div className="floating-icon animate-heartbeat">
              <FaHeartbeat />
            </div>
            <div className="floating-info">
              <h5>Cardiac Specialty</h5>
              <p>State-of-the-Art Heart Center</p>
            </div>
          </motion.div>

          {/* Floating Widget 2 */}
          <motion.div 
            className="floating-widget floating-widget-2"
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <div className="floating-icon">
              <FaUserMd />
            </div>
            <div className="floating-info">
              <h5>150+ Surgeons</h5>
              <p>Top Clinical Minds</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
