import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import './FAQ.css';

const FAQ_DATA = [
  {
    question: 'Do you accept international health insurance networks?',
    answer: 'Yes. We accept over 50 leading global insurance networks, including Allianz, Aetna, Cigna, Bupa, Blue Cross, and AXA. Our dedicated cashless billing desk will process your pre-authorization forms directly, so you do not have to pay out of pocket for inpatient procedures.'
  },
  {
    question: 'What are the visiting hours for the inpatient ICU and general wards?',
    answer: 'Visiting hours for General and Private rooms are between 11:00 AM - 01:00 PM and 05:00 PM - 07:00 PM daily. For Critical Care Units (ICU/NICU), visits are restricted to immediate family members and are limited to 11:30 AM - 12:30 PM to ensure maximum safety and sterile environments.'
  },
  {
    question: 'How do I request an immediate emergency ambulance dispatch?',
    answer: 'For acute emergencies, call our trauma hotline at +1 (800) 555-0199. Our trauma dispatch system is connected to GPS-equipped ambulances. The dispatch desk will pinpoint your location and deploy the nearest mobile ICU vehicle immediately.'
  },
  {
    question: 'Are digital or tele-consultation options available?',
    answer: 'Yes. AuraCare provides secure, HIPAA-compliant virtual health consultations. Patients can consult their doctors from home via high-definition video calls, view clinical laboratory outputs, and receive digital prescriptions directly inside our portal.'
  },
  {
    question: 'How do I apply for clinical residency, nursing, or career openings?',
    answer: 'We are always looking for premium healthcare professionals. Clinical residency candidates, board-certified physicians, and registered nursing professionals can submit their credentials directly to careers@auracare.com. View current openings in our global career network.'
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (idx) => {
    setActiveIndex(prevIndex => (prevIndex === idx ? null : idx));
  };

  return (
    <section id="faq" className="section faq-section" aria-label="Frequently Asked Questions">
      <div className="container">

        <div className="section-title-wrapper">
          <span className="section-tag">Patient Guidance</span>
          <h2 className="section-title">Common Healthcare Questions</h2>
          <p className="section-desc">
            Find immediate clarifications regarding ward policies, admissions, insurance claims, and telehealth consultations.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div 
                key={idx} 
                className={`faq-item ${isOpen ? 'open' : ''}`}
              >
                <button
                  className="faq-header"
                  onClick={() => toggleFAQ(idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-icon-wrapper" aria-hidden="true">
                    <FaChevronDown />
                  </span>
                </button>
                <div 
                  id={`faq-answer-${idx}`}
                  className="faq-panel"
                  role="region"
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
