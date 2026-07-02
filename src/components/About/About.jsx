import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaCheckCircle, FaTimes, FaGlobe, FaTrophy, FaHandshake, FaMedkit } from 'react-icons/fa';
import aboutHospital from '../../assets/about_hospital.png';
import './About.css';

const TABS = [
  {
    id: 'mission',
    title: 'Our Mission',
    icon: <FaMedkit />,
    desc: 'To deliver superior, compassionate, and patient-centered clinical care. We integrate world-class expertise, revolutionary medical research, and advanced diagnostic systems to heal, comfort, and restore health to every patient we serve.',
    highlights: ['Patient-Centric Treatment Plans', 'Ethical & Transparent Standards', 'Continuous Quality Improvement', 'Comprehensive Support Systems']
  },
  {
    id: 'vision',
    title: 'Our Vision',
    icon: <FaGlobe />,
    desc: 'To be internationally recognized as a leading destination for medical excellence, smart healthcare innovation, and clinical research. We aspire to set the global benchmark for patient outcomes, trauma care, and healthcare digitization.',
    highlights: ['Next-Generation Robotics', 'AI-Driven Diagnostics Center', 'Pioneering Medical Research', 'Green & Sustainable Operations']
  },
  {
    id: 'values',
    title: 'Core Values',
    icon: <FaHandshake />,
    desc: 'Our work is guided by five foundational values: Compassion, Integrity, Clinical Excellence, Collaborative Innovation, and Safety. We believe that premium healthcare requires both medical mastery and deep human connection.',
    highlights: ['Empathy & Compassion', 'Uncompromising Safety', 'Collaboration & Synergy', 'Honesty & Mutual Trust']
  }
];

export default function About() {
  const [activeTab, setActiveTab] = useState('mission');
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const activeData = TABS.find(tab => tab.id === activeTab);

  // Esc key handles for modal close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsVideoOpen(false);
      }
    };
    if (isVideoOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVideoOpen]);

  return (
    <section id="about" className="section" aria-label="About our healthcare institution">
      <div className="container">
        <div className="about-container">
          
          {/* Left Side: Media Banner with Play Trigger */}
          <div className="about-media-wrapper" onClick={() => setIsVideoOpen(true)} role="button" aria-label="Play hospital overview video">
            <img 
              src={aboutHospital} 
              alt="AuraCare Hospital state-of-the-art medical building facade" 
              className="about-img"
              loading="lazy"
            />
            <div className="about-overlay">
              <div className="play-btn">
                <FaPlay />
              </div>
            </div>
          </div>

          {/* Right Side: Description and Tabs */}
          <div className="about-content">
            <span className="section-tag">About AuraCare</span>
            <h2 className="about-title">Leading the Way in Medical Excellence</h2>
            <p className="about-intro">
              Founded in 2008, AuraCare has grown from a specialized cardiac clinic into an internationally JCI-accredited multi-speciality medical campus, combining world-class clinical expertise with an unparalleled patient comfort experience.
            </p>

            {/* Navigation Tabs */}
            <div className="about-tabs-list" role="tablist" aria-label="Mission, Vision, and Values">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls={`panel-${tab.id}`}
                  id={`tab-${tab.id}`}
                  className={`about-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.title}
                </button>
              ))}
            </div>

            {/* Tab content panel */}
            <div 
              id={`panel-${activeData.id}`}
              role="tabpanel" 
              aria-labelledby={`tab-${activeData.id}`}
              className="about-tab-panel"
            >
              <p>{activeData.desc}</p>
              <div className="about-tab-highlights">
                {activeData.highlights.map((hl, i) => (
                  <div key={i} className="about-tab-hl-item">
                    <FaCheckCircle aria-hidden="true" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Expandable Read More Content */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ overflow: 'hidden', marginTop: '1rem' }}
                >
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.975rem', lineHeight: '1.6' }}>
                    We host a roster of internationally trained surgeons, support over 45 diagnostic labs, and operate a round-the-clock Level-1 Trauma response network. Our patient-first hospitality includes VIP suites, cashless international insurance processing desks, and dedicated personal translation coordinators to make healthcare seamless.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              className="btn btn-secondary" 
              onClick={() => setIsExpanded(!isExpanded)}
              aria-expanded={isExpanded}
            >
              {isExpanded ? 'Show Less' : 'Read More About Us'}
            </button>
          </div>
        </div>
      </div>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div 
            className="video-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="video-modal-container">
              <button 
                className="video-close-btn" 
                onClick={() => setIsVideoOpen(false)}
                aria-label="Close video player"
              >
                <FaTimes />
              </button>
              <iframe 
                className="video-modal-iframe"
                src="https://www.youtube.com/embed/c95f3n82ZfI?autoplay=1" 
                title="AuraCare Smart Hospital Infrastructure Tour" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
