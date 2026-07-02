import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt } from 'react-icons/fa';
import doctor1 from '../../assets/doctor_1.png';
import doctor2 from '../../assets/doctor_2.png';
import doctor3 from '../../assets/doctor_3.png';
import './Doctors.css';

const DOCTORS_DATA = [
  {
    image: doctor1,
    name: 'Dr. Adrian Sterling, MD',
    speciality: 'Cardiology',
    qualification: 'FACC (USA), MBBS (Johns Hopkins)',
    experience: '18 Years',
    languages: 'English, Spanish',
    schedule: 'Mon - Fri (09:00 AM - 01:00 PM)'
  },
  {
    image: doctor2,
    name: 'Dr. Elena Rostova, PhD',
    speciality: 'Neurosurgery',
    qualification: 'FRCS (UK), MD (Oxford Medical)',
    experience: '14 Years',
    languages: 'English, Russian, French',
    schedule: 'Mon, Wed, Fri (02:00 PM - 06:00 PM)'
  },
  {
    image: doctor3,
    name: 'Dr. Marcus Vance, MD',
    speciality: 'Orthopaedic Surgery',
    qualification: 'FAAOS (USA), MD (Harvard Medical)',
    experience: '20 Years',
    languages: 'English, Arabic',
    schedule: 'Tue, Thu, Sat (10:00 AM - 02:00 PM)'
  }
];

export default function Doctors() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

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
    <section id="doctors" className="section docs-section" aria-label="Our Clinicians and Surgeons">
      <div className="container">

        <div className="section-title-wrapper">
          <span className="section-tag">Clinical Roster</span>
          <h2 className="section-title">Consult the World's Finest Specialists</h2>
          <p className="section-desc">
            Our department heads are internationally certified authorities with decades of surgical and clinical expertise.
          </p>
        </div>

        <motion.div 
          className="docs-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {DOCTORS_DATA.map((doc, idx) => (
            <motion.div 
              key={idx} 
              className="doc-card"
              variants={cardVariants}
            >
              <div className="doc-img-container">
                <img 
                  src={doc.image} 
                  alt={`Portrait of ${doc.name}`} 
                  className="doc-img"
                  loading="lazy"
                />
                <span className="doc-speciality-badge">{doc.speciality}</span>
              </div>

              <div className="doc-info">
                <h3 className="doc-name">{doc.name}</h3>
                <div className="doc-qual">{doc.qualification}</div>
                
                <div className="doc-stats">
                  <div className="doc-stat-row">
                    <span className="doc-stat-label">Clinical Experience:</span>
                    <span className="doc-stat-val">{doc.experience}</span>
                  </div>
                  <div className="doc-stat-row">
                    <span className="doc-stat-label">Languages Spoken:</span>
                    <span className="doc-stat-val">{doc.languages}</span>
                  </div>
                  <div className="doc-stat-row">
                    <span className="doc-stat-label">Availability:</span>
                    <span className="doc-stat-val" style={{ color: 'var(--accent)' }}>{doc.schedule}</span>
                  </div>
                </div>

                <a href="#appointment" className="btn btn-primary" onClick={handleBookClick}>
                  <FaCalendarAlt /> Schedule Consultation
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
