import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaHeartbeat, 
  FaBrain, 
  FaBone, 
  FaRibbon, 
  FaBaby, 
  FaAmbulance, 
  FaProcedures, 
  FaMicroscope, 
  FaChevronRight, 
  FaUserMd,
  FaRegEye
} from 'react-icons/fa';
import './Departments.css';

const DEPARTMENTS = [
  {
    icon: <FaHeartbeat />,
    name: 'Cardiology',
    desc: 'Expert treatment for coronary artery diseases, heart failures, and rhythm management.'
  },
  {
    icon: <FaBrain />,
    name: 'Neurology',
    desc: 'Comprehensive management of stroke, epilepsy, dementia, and complex spine disorders.'
  },
  {
    icon: <FaRibbon />,
    name: 'Oncology',
    desc: 'Advanced chemotherapy, precision radiotherapy, and robotic oncology surgeries.'
  },
  {
    icon: <FaBone />,
    name: 'Orthopaedics',
    desc: 'Joint replacements, sports medicine, and minimally invasive bone reconstructions.'
  },
  {
    icon: <FaBaby />,
    name: 'Paediatrics',
    desc: 'Newborn screening, pediatric ICU monitoring, and childhood development care.'
  },
  {
    icon: <FaAmbulance />,
    name: 'Emergency',
    desc: '24/7 Level-1 trauma response for acute cardiac arrests, poisoning, and shock.'
  },
  {
    icon: <FaProcedures />,
    name: 'Critical ICU',
    desc: 'Level-3 ICU beds with dedicated round-the-clock clinicians and ventilators.'
  },
  {
    icon: <FaMicroscope />,
    name: 'Radiology',
    desc: 'Digital 3T MRI, 128-slice CT scans, ultrasonography, and interventional radiology.'
  },
  {
    icon: <FaRegEye />,
    name: 'Ophthalmology',
    desc: 'Advanced cataract surgeries, LASIK vision correction, and glaucoma therapy.'
  },
  {
    icon: <FaUserMd />,
    name: 'Internal Medicine',
    desc: 'Management of complex multi-system chronic illnesses, diabetes, and hypertension.'
  }
];

export default function Departments() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section id="departments" className="section dept-section" aria-label="Clinical Departments">
      <div className="container">
        
        <div className="section-title-wrapper">
          <span className="section-tag">Centres of Excellence</span>
          <h2 className="section-title">Specialized Clinical Care</h2>
          <p className="section-desc">
            Our multi-speciality wings are equipped with international-grade technologies and staffed by top clinicians.
          </p>
        </div>

        <motion.div 
          className="dept-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {DEPARTMENTS.map((dept, index) => (
            <motion.div 
              key={index} 
              className="dept-card"
              variants={cardVariants}
              role="button"
              tabIndex={0}
              aria-label={`Learn more about ${dept.name} department`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  // Trigger navigation or popup detail
                }
              }}
            >
              <div className="dept-icon" aria-hidden="true">
                {dept.icon}
              </div>
              <h3 className="dept-name">{dept.name}</h3>
              <p className="dept-desc">{dept.desc}</p>
              <span className="dept-arrow">
                Explore Department <FaChevronRight aria-hidden="true" />
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile Swipe Indicators */}
        <div className="dept-carousel-hint" aria-hidden="true">
          <span className="hint-dot active"></span>
          <span className="hint-dot"></span>
          <span className="hint-dot"></span>
          <span>Swipe to view all</span>
        </div>

      </div>
    </section>
  );
}
