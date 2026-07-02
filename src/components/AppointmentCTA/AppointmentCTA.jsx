import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaCalendarCheck, FaRegClock } from 'react-icons/fa';
import './AppointmentCTA.css';

const SPECIALITIES = [
  { value: 'cardiology', label: 'Cardiology (Heart Care)' },
  { value: 'neurology', label: 'Neurology (Brain & Spine)' },
  { value: 'orthopaedics', label: 'Orthopaedic Surgery' },
  { value: 'pediatrics', label: 'Paediatrics (Child Care)' },
  { value: 'radiology', label: 'Radiology (Scans & Diagnostics)' }
];

const DOCTORS_BY_SPECIALITY = {
  cardiology: ['Dr. Adrian Sterling, MD', 'Dr. Julia Hart, MD'],
  neurology: ['Dr. Elena Rostova, PhD', 'Dr. Richard Cole, MD'],
  orthopaedics: ['Dr. Marcus Vance, MD', 'Dr. Sandra Bell, MD'],
  pediatrics: ['Dr. Toby Vance, MD', 'Dr. Clara Bow, MD'],
  radiology: ['Dr. Samuel Stern, MD', 'Dr. Lisa Cruz, MD']
};

export default function AppointmentCTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    speciality: 'cardiology',
    doctor: '',
    date: '',
    timeSlot: 'morning'
  });

  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingId, setBookingId] = useState('');

  // Update available doctors when speciality changes
  useEffect(() => {
    const docs = DOCTORS_BY_SPECIALITY[formData.speciality] || [];
    setAvailableDoctors(docs);
    setFormData(prev => ({ ...prev, doctor: docs[0] || '' }));
  }, [formData.speciality]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple verification check
    if (!formData.name || !formData.email || !formData.phone || !formData.date) {
      alert("Please fill in all required fields.");
      return;
    }

    // Generate a random confirmation ID
    const randomId = 'AC-' + Math.floor(100000 + Math.random() * 900000);
    setBookingId(randomId);
    setIsSuccess(true);

    // Reset fields after successful schedule
    setFormData({
      name: '',
      email: '',
      phone: '',
      speciality: 'cardiology',
      doctor: DOCTORS_BY_SPECIALITY['cardiology'][0],
      date: '',
      timeSlot: 'morning'
    });

    // Auto-hide success message after 8 seconds
    setTimeout(() => {
      setIsSuccess(false);
    }, 8000);
  };

  return (
    <section id="appointment" className="section apt-section" aria-label="Book Clinical Appointment">
      <div className="container apt-container">
        
        {/* Left Side: General Info */}
        <div className="apt-content">
          <span className="section-tag">Direct Scheduling</span>
          <h2 className="apt-title">Book a Consultation with Our Specialists</h2>
          <p className="apt-desc">
            Fill in our premium digital scheduling portal to secure a slot. Our scheduling desk will call you back within 1 hour to finalize your timing.
          </p>

          <div className="apt-contact-cards">
            <div className="apt-contact-card">
              <div className="apt-contact-icon" aria-hidden="true">
                <FaPhoneAlt />
              </div>
              <div className="apt-contact-info">
                <h4>Call Scheduling Desk</h4>
                <p><a href="tel:+18005550188">+1 (800) 555-0188</a> (Toll-Free)</p>
              </div>
            </div>
            <div className="apt-contact-card">
              <div className="apt-contact-icon" aria-hidden="true">
                <FaEnvelope />
              </div>
              <div className="apt-contact-info">
                <h4>Email Admissions</h4>
                <p><a href="mailto:admissions@auracare.com">admissions@auracare.com</a></p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Appointment Booking Form Card */}
        <div className="apt-form-card">
          <h3 className="apt-form-title">Consultation Booking Form</h3>
          
          <AnimatePresence>
            {isSuccess && (
              <motion.div 
                className="apt-success-banner"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="alert"
              >
                <span>🎉 Consultation Requested Successfully!</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>
                  Your Confirmation ID is <strong>{bookingId}</strong>. A staff member will contact you shortly to confirm the slot.
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <form className="apt-form" onSubmit={handleSubmit}>
            <div className="form-group-full">
              <label htmlFor="name" className="form-label">Full Name *</label>
              <input 
                type="text" 
                id="name" 
                name="name"
                className="form-input" 
                placeholder="e.g. John Doe"
                required 
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="email" className="form-label">Email Address *</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                className="form-input" 
                placeholder="e.g. john@example.com"
                required 
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="phone" className="form-label">Phone Number *</label>
              <input 
                type="tel" 
                id="phone" 
                name="phone"
                className="form-input" 
                placeholder="e.g. +1 (555) 012-3456"
                required 
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="speciality" className="form-label">Speciality *</label>
              <select 
                id="speciality" 
                name="speciality"
                className="form-select"
                value={formData.speciality}
                onChange={handleChange}
              >
                {SPECIALITIES.map(spec => (
                  <option key={spec.value} value={spec.value}>{spec.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="doctor" className="form-label">Consulting Doctor</label>
              <select 
                id="doctor" 
                name="doctor"
                className="form-select"
                value={formData.doctor}
                onChange={handleChange}
              >
                {availableDoctors.map((doc, idx) => (
                  <option key={idx} value={doc}>{doc}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="date" className="form-label">Preferred Date *</label>
              <input 
                type="date" 
                id="date" 
                name="date"
                className="form-input" 
                required 
                value={formData.date}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="timeSlot" className="form-label">Preferred Time Slot</label>
              <select 
                id="timeSlot" 
                name="timeSlot"
                className="form-select"
                value={formData.timeSlot}
                onChange={handleChange}
              >
                <option value="morning">Morning (08:00 AM - 12:00 PM)</option>
                <option value="afternoon">Afternoon (12:00 PM - 04:00 PM)</option>
                <option value="evening">Evening (04:00 PM - 08:00 PM)</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary">
              <FaCalendarCheck /> Request Scheduled Consultation
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
