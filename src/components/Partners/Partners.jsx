import React from 'react';
import { 
  FaShieldAlt, 
  FaBriefcaseMedical, 
  FaHandHoldingHeart, 
  FaHospitalSymbol, 
  FaMedkit,
  FaHeartbeat,
  FaUserShield
} from 'react-icons/fa';
import './Partners.css';

const PARTNERS = [
  { name: 'Allianz Health', icon: <FaShieldAlt /> },
  { name: 'Aetna Global', icon: <FaBriefcaseMedical /> },
  { name: 'Cigna Care', icon: <FaHandHoldingHeart /> },
  { name: 'Bupa Premium', icon: <FaMedkit /> },
  { name: 'Blue Cross', icon: <FaHospitalSymbol /> },
  { name: 'AXA Medical', icon: <FaUserShield /> },
  { name: 'MetLife Health', icon: <FaHeartbeat /> }
];

export default function Partners() {
  // Repeat the list to allow seamless infinite loops
  const repeatedPartners = [...PARTNERS, ...PARTNERS];

  return (
    <section className="partners-section" aria-label="Insurance and Accreditations Partners">
      <div className="container">
        <h2 className="partners-title">Cashless & Direct Billing Partners Globally</h2>
        <div className="partners-slider-wrapper">
          <div className="partners-track">
            {repeatedPartners.map((partner, index) => (
              <div 
                key={`${partner.name}-${index}`} 
                className="partner-logo-card"
                role="listitem"
              >
                {partner.icon}
                <span>{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
