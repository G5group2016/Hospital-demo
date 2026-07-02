import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeartbeat, FaPhoneAlt, FaCalendarAlt } from 'react-icons/fa';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Departments', href: '#departments' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Health Packages', href: '#packages' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'Careers', href: '#faq' }, // Careers details embedded inside FAQ section or page footer
  { label: 'Contact', href: '#footer' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const drawerRef = useRef(null);

  // Monitor page scroll to apply translucent/glass navbar state
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor scroll positioning to update active navigation highlights
  useEffect(() => {
    const sections = NAV_ITEMS.map(item => document.querySelector(item.href)).filter(Boolean);
    
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Trigger active state when section is centered
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach(sec => observer.observe(sec));
    return () => {
      sections.forEach(sec => observer.unobserve(sec));
    };
  }, []);

  // Keyboard navigation & Outside Clicks for mobile drawer accessibility
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleOutsideClick = (e) => {
      if (isOpen && drawerRef.current && !drawerRef.current.contains(e.target) && !e.target.closest('.menu-toggle')) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('mousedown', handleOutsideClick);
    } else {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
    }

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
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
    <div className={`navbar-wrapper ${isScrolled ? 'scrolled' : ''}`}>
      <header className="navbar" role="banner">
        <div className="container navbar-container">
          {/* Logo */}
          <div className="logo" onClick={(e) => handleLinkClick(e, '#home')} role="button" aria-label="AuraCare Home">
            <div className="logo-icon animate-heartbeat">
              <FaHeartbeat />
            </div>
            <span>Aura<span style={{ color: 'var(--secondary)' }}>Care</span></span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="nav-links" role="navigation" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`nav-link ${activeSection === item.href.slice(1) ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="nav-actions">
            <a href="#appointment" className="btn btn-outline" onClick={(e) => handleLinkClick(e, '#appointment')}>
              <FaCalendarAlt /> Book Appointment
            </a>
            <a href="tel:+18005550199" className="btn btn-emergency pulse-emergency">
              <FaPhoneAlt /> Emergency
            </a>
          </div>

          {/* Hamburger Menu Toggle */}
          <button
            className={`menu-toggle ${isOpen ? 'open' : ''}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Toggle Navigation Menu"
            aria-controls="mobile-drawer"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="mobile-menu-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.div
              id="mobile-drawer"
              ref={drawerRef}
              className="mobile-menu-drawer"
              role="dialog"
              aria-label="Mobile Navigation Menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <nav className="mobile-nav-links" role="navigation">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`mobile-nav-link ${activeSection === item.href.slice(1) ? 'active' : ''}`}
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mobile-actions">
                <a href="#appointment" className="btn btn-primary" onClick={(e) => handleLinkClick(e, '#appointment')}>
                  <FaCalendarAlt /> Book Appointment
                </a>
                <a href="tel:+18005550199" className="btn btn-emergency">
                  <FaPhoneAlt /> Emergency Call
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
