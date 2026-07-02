import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaMicroscope, 
  FaProcedures, 
  FaBaby, 
  FaVial, 
  FaPlusCircle, 
  FaBriefcaseMedical,
  FaCheck
} from 'react-icons/fa';
import './Facilities.css';

const FACILITIES = [
  {
    icon: <FaMicroscope />,
    title: '3T Intraoperative MRI',
    desc: 'High-resolution imaging performed directly in the surgery suite to verify surgical borders during brain operations.',
    specs: ['Tesla-3 Magnets', 'Intra-op Realtime Scans', 'Reduced Noise Cabin']
  },
  {
    icon: <FaProcedures />,
    title: 'Hybrid Robotic OT Suite',
    desc: 'Equipped with the DaVinci robotic surgical arms and integrated angiographic displays for ultra-precise minimally invasive access.',
    specs: ['Robotic Arms Assistance', 'Integrated Angiography', 'Laminar Airflows']
  },
  {
    icon: <FaBaby />,
    title: 'Level-3 Neonatal ICU (NICU)',
    desc: 'Advanced neonatal incubators and micro-ventilators operated by on-site neonatologists for critical infant support.',
    specs: ['Smart Incubators', '24/7 Neonatal Specialists', 'Surfactant Therapy']
  },
  {
    icon: <FaVial />,
    title: 'Fully Automated Robotic Lab',
    desc: 'Robotic tube distribution pipelines linked to clinical chemistry analyzers, delivering blood test panel outputs in under 45 minutes.',
    specs: ['Robotic Sorting Tube', 'Barcoded Tracking', '99.98% Accuracy']
  },
  {
    icon: <FaPlusCircle />,
    title: 'Level-1 Emergency Center',
    desc: 'Equipped with dedicated, on-site resuscitation bays, a direct ambulance heliport, and immediate access to CT scanner pods.',
    specs: ['Dedicated Heliport Access', 'Resuscitation Bays', 'Onsite Blood Bank']
  },
  {
    icon: <FaBriefcaseMedical />,
    title: 'Premium Dialysis Pavilion',
    desc: 'Advanced hemodialysis setups utilizing high-flux biocompatible membranes with personalized media systems for recovery comfort.',
    specs: ['High-Flux Dialyzers', 'Personal Media Terminals', 'Renal Nutrition Desk']
  }
];

export default function Facilities() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { type: 'spring', stiffness: 100, damping: 18 }
    }
  };

  return (
    <section id="facilities" className="section fac-section" aria-label="Smart Medical Facilities">
      <div className="container">

        <div className="section-title-wrapper">
          <span className="section-tag" style={{ color: 'var(--accent)', background: 'rgba(22, 163, 74, 0.08)' }}>Smart Infrastructure</span>
          <h2 className="section-title">State-of-the-Art Facilities</h2>
          <p className="section-desc">
            We continuously invest in premium clinical innovations and smart robotic layouts to maximize recovery safety and efficiency.
          </p>
        </div>

        <motion.div 
          className="fac-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {FACILITIES.map((fac, idx) => (
            <motion.div 
              key={idx} 
              className="fac-card"
              variants={cardVariants}
            >
              <div className="fac-icon-container" aria-hidden="true">
                {fac.icon}
              </div>
              <h3 className="fac-title">{fac.title}</h3>
              <p className="fac-desc">{fac.desc}</p>
              
              <div className="fac-specs-list">
                {fac.specs.map((spec, sIdx) => (
                  <div key={sIdx} className="fac-spec-item">
                    <FaCheck aria-hidden="true" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
