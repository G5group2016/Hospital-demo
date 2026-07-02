import React from 'react';
import { motion } from 'framer-motion';
import './Awards.css';

const TIMELINE_DATA = [
  {
    year: '2008',
    title: 'Genesis of AuraCare',
    desc: 'Began clinical operations as a specialized 50-bed cardiovascular center, serving local communities with top cardiac care.',
    position: 'left'
  },
  {
    year: '2012',
    title: 'ISO 9001 Certification',
    desc: 'Earned our first international ISO quality standard, automating patient records and clinical safety compliance checks.',
    position: 'right'
  },
  {
    year: '2016',
    title: 'National NABH Accreditation',
    desc: 'Formally granted the National Accreditation Board for Hospitals Gold Certificate, recognizing premium nursing care standards.',
    position: 'left'
  },
  {
    year: '2020',
    title: 'JCI US Accreditation Seal',
    desc: 'Awarded the Joint Commission International Gold Seal of Approval, ranking AuraCare in the top tier of medical facilities globally.',
    position: 'right'
  },
  {
    year: '2024',
    title: 'Robotic Surgery & Smart Clinic',
    desc: 'Commissioned the latest DaVinci robotic system and launched AI-enhanced clinical workflows for cancer diagnostics.',
    position: 'left'
  }
];

export default function Awards() {
  return (
    <section id="awards" className="section awards-section" aria-label="Certifications and Milestones Timeline">
      <div className="container">

        <div className="section-title-wrapper">
          <span className="section-tag">Quality Accreditations</span>
          <h2 className="section-title">Timeline of Medical Trust</h2>
          <p className="section-desc">
            We hold ourselves to the most rigorous international clinical benchmarks. Our milestones reflect our dedication to patients.
          </p>
        </div>

        <div className="timeline">
          {TIMELINE_DATA.map((item, idx) => (
            <TimelineItem 
              key={idx}
              year={item.year}
              title={item.title}
              desc={item.desc}
              position={item.position}
              idx={idx}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

function TimelineItem({ year, title, desc, position, idx }) {
  return (
    <motion.div 
      className={`timeline-item ${position}`}
      initial={{ opacity: 0, x: position === 'left' ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: idx * 0.1 }}
    >
      <div className="timeline-dot" aria-hidden="true"></div>
      <div className="timeline-content">
        <span className="timeline-year">{year}</span>
        <h3 className="timeline-title">{title}</h3>
        <p className="timeline-desc">{desc}</p>
      </div>
    </motion.div>
  );
}
