import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaUserMd, 
  FaPhoneVolume, 
  FaMicroscope, 
  FaHandHoldingHeart, 
  FaFileInvoiceDollar, 
  FaGlobeAmericas 
} from 'react-icons/fa';
import './WhyChooseUs.css';

const CARDS_DATA = [
  {
    icon: <FaUserMd />,
    title: 'Board-Certified Clinicians',
    desc: 'Our senior specialists hold advanced certifications from leading US, UK, and European universities, ensuring world-class clinical guidance.',
    accent: false
  },
  {
    icon: <FaPhoneVolume />,
    title: '24/7 Level-1 ICU Care',
    desc: 'A dedicated, round-the-clock rapid response trauma center with onsite blood bank, cardiac life support, and emergency surgeries.',
    accent: true // Highlight card
  },
  {
    icon: <FaMicroscope />,
    title: 'Advanced Robotic Tech',
    desc: 'Equipped with the DaVinci surgical system, AI-driven digital radiology scanners, and hybrid operation suites for minimal invasion.',
    accent: false
  },
  {
    icon: <FaHandHoldingHeart />,
    title: 'Premium Patient Experience',
    desc: 'From personal translators and luxury recovery suites to dedicated hospitality managers, we treat patients like family.',
    accent: false
  },
  {
    icon: <FaFileInvoiceDollar />,
    title: 'Cashless & Direct Billing',
    desc: 'Direct tie-ups with 50+ global insurance firms for cashless billing, plus clear, transparent treatment packages with zero hidden fees.',
    accent: false
  },
  {
    icon: <FaGlobeAmericas />,
    title: 'International Accreditations',
    desc: 'JCI (Joint Commission International) USA certified infrastructure, adhering to the absolute highest criteria of hygiene and patient safety.',
    accent: false
  }
];

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  return (
    <section id="why-choose-us" className="section wcu-section" aria-label="Why Choose Our Hospital">
      <div className="container">
        
        <div className="section-title-wrapper">
          <span className="section-tag">Our Strengths</span>
          <h2 className="section-title">The Standard of Healthcare Excellence</h2>
          <p className="section-desc">
            We combine clinical intelligence, modern technology, and compassionate dedication to deliver high-quality, safe, and premium care.
          </p>
        </div>

        <motion.div 
          className="wcu-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {CARDS_DATA.map((card, index) => (
            <motion.div 
              key={index} 
              className={`wcu-card ${card.accent ? 'accent-card' : ''}`}
              variants={cardVariants}
            >
              <div className="wcu-icon-box" aria-hidden="true">
                {card.icon}
              </div>
              <h3 className="wcu-card-title">{card.title}</h3>
              <p className="wcu-card-desc">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
