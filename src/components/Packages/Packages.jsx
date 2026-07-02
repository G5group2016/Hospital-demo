import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaTimes, FaRegCheckCircle, FaMinus } from 'react-icons/fa';
import './Packages.css';

const PACKAGES_DATA = [
  {
    name: 'Basic Wellness',
    desc: 'Ideal for annual preventive screening and metabolic checkpoints.',
    price: '$99',
    popular: false,
    features: [
      'Complete Blood Count (CBC)',
      'Fasting Blood Sugar',
      'Urine Analysis (Routine)',
      'Basic Kidney Screening (Creatinine)',
      'Physician General Consultation'
    ]
  },
  {
    name: 'Advanced Screening',
    desc: 'Thorough screening of cardiac, thyroid, and renal bio-markers.',
    price: '$249',
    popular: false,
    features: [
      'Everything in Basic +',
      'ECG & Lipid Profiling',
      'Comprehensive Thyroid Panel (T3/T4/TSH)',
      'Liver & Renal Function Tests',
      'Consultation with Senior Consultant'
    ]
  },
  {
    name: 'Executive Health',
    desc: 'Premium full-body review with specialized cardiac and pulmonary stress tests.',
    price: '$499',
    popular: true,
    features: [
      'Everything in Advanced +',
      'Cardiac Stress Test (TMT)',
      'Chest X-Ray & Abdomen Ultrasound',
      'Pulmonary Function Tests (PFT)',
      'Post-Checkup Dietitian Assessment'
    ]
  },
  {
    name: 'Senior Citizen Care',
    desc: 'Tailored diagnostics addressing bone health, geriatric care, and arthritis checkups.',
    price: '$299',
    popular: false,
    features: [
      'Geriatric Consult & Vitals Check',
      'Bone Mineral Density (BMD)',
      'Rheumatoid Factor Arthritis Screen',
      'Audiology & Basic Vision test',
      'Cardiology Consulting (ECG)'
    ]
  }
];

export default function Packages() {
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Esc key handles for modal close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsCompareOpen(false);
      }
    };
    if (isCompareOpen) {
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
  }, [isCompareOpen]);

  const handleBookClick = (e) => {
    e.preventDefault();
    const target = document.querySelector('#appointment');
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
    <section id="packages" className="section pkg-section" aria-label="Health Packages Screening Options">
      <div className="container">

        <div className="section-title-wrapper">
          <span className="section-tag">Preventative Care</span>
          <h2 className="section-title">Comprehensive Health Screenings</h2>
          <p className="section-desc">
            Early detection is the key to longevity. Select from our customized diagnostic screenings designed for every stage of life.
          </p>
        </div>

        <div className="pkg-grid">
          {PACKAGES_DATA.map((pkg, idx) => (
            <div 
              key={idx} 
              className={`pkg-card ${pkg.popular ? 'popular' : ''}`}
            >
              {pkg.popular && <span className="pkg-popular-badge">Popular Choice</span>}
              <h3 className="pkg-name">{pkg.name}</h3>
              <p className="pkg-desc">{pkg.desc}</p>
              
              <div className="pkg-price-wrapper">
                <div className="pkg-price">
                  {pkg.price}
                  <span>/ Screening</span>
                </div>
              </div>

              <ul className="pkg-features">
                {pkg.features.map((feat, fIdx) => (
                  <li key={fIdx} className="pkg-feature-item">
                    <FaCheckCircle aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pkg-actions">
                <a href="#appointment" className="btn btn-primary" onClick={handleBookClick}>
                  Book Package
                </a>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setIsCompareOpen(true)}
                >
                  Compare Plans
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Comparison Modal Overlay */}
      <AnimatePresence>
        {isCompareOpen && (
          <motion.div 
            className="comp-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="comp-modal"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="comparison-title"
            >
              <button 
                className="comp-close" 
                onClick={() => setIsCompareOpen(false)}
                aria-label="Close comparison view"
              >
                <FaTimes />
              </button>
              <h3 id="comparison-title" className="comp-title">Compare Preventive Screenings</h3>
              
              <div className="comp-table-wrapper">
                <table className="comp-table">
                  <thead>
                    <tr>
                      <th>Service Details</th>
                      <th>Basic</th>
                      <th>Advanced</th>
                      <th>Executive</th>
                      <th>Senior Care</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Complete Blood Count (CBC)</td>
                      <td><FaCheckCircle style={{ color: 'var(--primary)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--primary)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--accent)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--primary)' }} /></td>
                    </tr>
                    <tr>
                      <td>Metabolic Glucose Check</td>
                      <td><FaCheckCircle style={{ color: 'var(--primary)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--primary)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--accent)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--primary)' }} /></td>
                    </tr>
                    <tr>
                      <td>ECG & Cardiac Screening</td>
                      <td><FaMinus style={{ color: 'var(--text-muted)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--primary)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--accent)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--primary)' }} /></td>
                    </tr>
                    <tr>
                      <td>Thyroid Panel (T3/T4/TSH)</td>
                      <td><FaMinus style={{ color: 'var(--text-muted)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--primary)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--accent)' }} /></td>
                      <td><FaMinus style={{ color: 'var(--text-muted)' }} /></td>
                    </tr>
                    <tr>
                      <td>Chest X-Ray & Ultrasound</td>
                      <td><FaMinus style={{ color: 'var(--text-muted)' }} /></td>
                      <td><FaMinus style={{ color: 'var(--text-muted)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--accent)' }} /></td>
                      <td><FaMinus style={{ color: 'var(--text-muted)' }} /></td>
                    </tr>
                    <tr>
                      <td>Bone Mineral Density (BMD)</td>
                      <td><FaMinus style={{ color: 'var(--text-muted)' }} /></td>
                      <td><FaMinus style={{ color: 'var(--text-muted)' }} /></td>
                      <td><FaMinus style={{ color: 'var(--text-muted)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--primary)' }} /></td>
                    </tr>
                    <tr>
                      <td>Dietitian Assessment</td>
                      <td><FaMinus style={{ color: 'var(--text-muted)' }} /></td>
                      <td><FaMinus style={{ color: 'var(--text-muted)' }} /></td>
                      <td><FaCheckCircle style={{ color: 'var(--accent)' }} /></td>
                      <td><FaMinus style={{ color: 'var(--text-muted)' }} /></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
