import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaChevronLeft, FaChevronRight, FaUserAlt } from 'react-icons/fa';
import patient1 from '../../assets/patient_1.png';
import './Testimonials.css';

const TESTIMONIALS = [
  {
    rating: 5,
    text: "The cardiac team at AuraCare saved my life. From the immediate trauma response to the JCI accredited cardiac surgery theater, everything was managed with pixel-perfect clinical precision. The ICU nurses were exceptionally compassionate, and the recovery suite felt like a 5-star hotel.",
    name: 'Sarah Jenkins',
    title: 'Post-Bypass Recovery Patient',
    avatar: patient1
  },
  {
    rating: 5,
    text: "I was told I might never regain full mobility in my knee after a severe skiing accident. The orthopedic team performed minimally invasive robotic arthroscopy. The custom rehabilitation plan helped me recover in record time. I am now back to running marathons!",
    name: 'David K. Miller',
    title: 'Sports Arthroscopy Patient',
    avatar: '' // Will fallback to user icon
  },
  {
    rating: 5,
    text: "We traveled internationally for our son's pediatric neuro-reconstruction. AuraCare's international care desk coordinated our transport, visa, and assigned a dedicated Arabic translator. The surgical outcome was flawless, and the billing process was entirely cashless.",
    name: 'Fatima Al-Mansoori',
    title: 'International Pediatric Care Parent',
    avatar: ''
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[index];

  return (
    <section id="testimonials" className="section test-section" aria-label="Patient Testimonials">
      <div className="container">
        
        <div className="section-title-wrapper">
          <span className="section-tag">Patient Stories</span>
          <h2 className="section-title">Compassion in Action</h2>
          <p className="section-desc">
            Nothing tells our story better than the words of the patients who have experienced our clinical excellence first-hand.
          </p>
        </div>

        <div className="test-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              className="test-card"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              {/* Stars */}
              <div className="test-stars">
                {[...Array(current.rating)].map((_, i) => (
                  <FaStar key={i} aria-hidden="true" />
                ))}
              </div>

              {/* Text */}
              <blockquote className="test-text">
                "{current.text}"
              </blockquote>

              {/* Profile */}
              <div className="test-profile">
                {current.avatar ? (
                  <img src={current.avatar} alt={current.name} className="test-avatar" />
                ) : (
                  <div className="test-avatar" style={{ background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                    <FaUserAlt />
                  </div>
                )}
                <div className="test-profile-info">
                  <h4>{current.name}</h4>
                  <p>{current.title}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="test-controls">
            <button 
              className="test-arrow-btn" 
              onClick={handlePrev} 
              aria-label="Previous testimonial"
            >
              <FaChevronLeft />
            </button>
            <div className="test-dots" aria-hidden="true">
              {TESTIMONIALS.map((_, i) => (
                <span
                  key={i}
                  className={`test-dot ${index === i ? 'active' : ''}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button 
              className="test-arrow-btn" 
              onClick={handleNext} 
              aria-label="Next testimonial"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
