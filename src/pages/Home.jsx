import React, { useState, useEffect } from 'react';
import { FaHeartbeat, FaArrowUp } from 'react-icons/fa';
import TopBar from '../components/TopBar/TopBar';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import Statistics from '../components/Statistics/Statistics';
import Partners from '../components/Partners/Partners';
import About from '../components/About/About';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Departments from '../components/Departments/Departments';
import Doctors from '../components/Doctors/Doctors';
import Facilities from '../components/Facilities/Facilities';
import Packages from '../components/Packages/Packages';
import Testimonials from '../components/Testimonials/Testimonials';
import Awards from '../components/Awards/Awards';
import Blogs from '../components/Blogs/Blogs';
import EmergencyCTA from '../components/EmergencyCTA/EmergencyCTA';
import AppointmentCTA from '../components/AppointmentCTA/AppointmentCTA';
import FAQ from '../components/FAQ/FAQ';
import Footer from '../components/Footer/Footer';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // 1. Initial Loading Screen Timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // 2. Track Page Scroll for Progress Indicator and Back-to-Top button visibility
  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // Show back-to-top button if scrolled past 400px
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (isLoading) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999
      }}>
        <div className="animate-heartbeat" style={{
          fontSize: '4.5rem',
          color: 'var(--primary)',
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <FaHeartbeat />
        </div>
        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.75rem',
          fontWeight: 800,
          color: 'var(--text-dark)',
          margin: 0
        }}>
          Aura<span style={{ color: 'var(--secondary)' }}>Care</span>
        </h2>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.875rem',
          color: 'var(--text-muted)',
          marginTop: '0.5rem',
          letterSpacing: '0.05em',
          textTransform: 'uppercase'
        }}>
          Accredited Medical Excellence...
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Scroll Progress Bar */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: `${scrollProgress}%`,
        height: '4px',
        backgroundColor: 'var(--secondary)',
        zIndex: 2000,
        transition: 'width 0.1s ease-out'
      }} />

      {/* Main Layout */}
      <TopBar />
      <Navbar />
      
      <main role="main">
        <Hero />
        <Statistics />
        <Partners />
        <About />
        <WhyChooseUs />
        <Departments />
        <Doctors />
        <Facilities />
        <Packages />
        <Testimonials />
        <Awards />
        <Blogs />
        <EmergencyCTA />
        <AppointmentCTA />
        <FAQ />
      </main>
      
      <Footer />

      {/* Back-to-Top button */}
      {showBackToTop && (
        <button
          onClick={handleBackToTop}
          aria-label="Scroll back to top of page"
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary)',
            color: '#FFFFFF',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.2rem',
            boxShadow: 'var(--shadow-lg)',
            cursor: 'pointer',
            zIndex: 999,
            transition: 'all var(--transition-fast)',
            outline: 'none'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--primary-hover)';
            e.currentTarget.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--primary)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <FaArrowUp />
        </button>
      )}
    </>
  );
}
