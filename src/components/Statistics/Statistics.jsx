import React, { useRef, useState, useEffect } from 'react';
import { FaUserPlus, FaUserMd, FaHospital, FaBed, FaAward, FaMapMarkedAlt } from 'react-icons/fa';
import useCountUp from '../../hooks/useCountUp';
import './Statistics.css';

const STATS_DATA = [
  { id: 1, icon: <FaUserPlus />, value: 250, suffix: 'K+', label: 'Patients Treated' },
  { id: 2, icon: <FaUserMd />, value: 350, suffix: '+', label: 'Lead Physicians' },
  { id: 3, icon: <FaHospital />, value: 45, suffix: '+', label: 'Specialities' },
  { id: 4, icon: <FaBed />, value: 150, suffix: '+', label: 'ICU Ventilators' },
  { id: 5, icon: <FaAward />, value: 28, suffix: '+', label: 'Global Accolades' },
  { id: 6, icon: <FaMapMarkedAlt />, value: 12, suffix: '', label: 'Branches Worldwide' }
];

export default function Statistics() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="stats-section" aria-label="Clinical statistics">
      <div className="container">
        <div className="stats-grid">
          {STATS_DATA.map((stat) => (
            <StatCounter 
              key={stat.id} 
              icon={stat.icon} 
              value={stat.value} 
              suffix={stat.suffix} 
              label={stat.label} 
              trigger={inView} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCounter({ icon, value, suffix, label, trigger }) {
  const animatedValue = useCountUp(value, 2000, trigger);
  
  return (
    <div className="stat-item">
      <div className="stat-icon" aria-hidden="true">
        {icon}
      </div>
      <div className="stat-number">
        {animatedValue}
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
