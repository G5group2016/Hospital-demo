import React from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import Home from './pages/Home';

// SEO Schemas Definitions
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  "name": "AuraCare Multi-Speciality Hospital & Research Center",
  "alternateName": "AuraCare Health Center",
  "url": "https://www.auracarehospital.com",
  "logo": "https://www.auracarehospital.com/assets/logo.png",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+1-800-555-0199",
      "contactType": "emergency",
      "areaServed": "US",
      "availableLanguage": ["en", "es", "ar"]
    },
    {
      "@type": "ContactPoint",
      "telephone": "+1-800-555-0188",
      "contactType": "customer service",
      "areaServed": "US",
      "availableLanguage": ["en"]
    }
  ],
  "medicalSpecialty": [
    "Cardiology",
    "Neurology",
    "Oncology",
    "Orthopedics",
    "Pediatrics",
    "EmergencyMedicine"
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1200 AuraCare Way",
    "addressLocality": "Rochester",
    "addressRegion": "MN",
    "postalCode": "55901",
    "addressCountry": "US"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "00:00",
    "closes": "23:59"
  }
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Do you accept international health insurance networks?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We accept over 50 leading global insurance networks, including Allianz, Aetna, Cigna, Bupa, Blue Cross, and AXA. Our dedicated cashless billing desk will process your pre-authorization forms directly."
      }
    },
    {
      "@type": "Question",
      "name": "What are the visiting hours for the inpatient ICU and general wards?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Visiting hours for General and Private rooms are between 11:00 AM - 01:00 PM and 05:00 PM - 07:00 PM daily. For Critical Care Units (ICU/NICU), visits are restricted to 11:30 AM - 12:30 PM."
      }
    },
    {
      "@type": "Question",
      "name": "How do I request an immediate emergency ambulance dispatch?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For acute emergencies, call our trauma hotline at +1 (800) 555-0199. Our trauma dispatch system is connected to GPS-equipped ambulances."
      }
    }
  ]
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.auracarehospital.com"
    }
  ]
};

function App() {
  return (
    <HelmetProvider>
      <div className="App">
        {/* Helmet Meta Injectors */}
        <Helmet>
          <title>AuraCare | Leading Multi-Speciality Hospital & Research Center</title>
          <meta name="description" content="AuraCare is an internationally JCI-accredited medical campus providing premium robotic surgery, oncology, cardiology, and Level-1 trauma emergency helpline care." />
          <meta name="keywords" content="hospital, cardiology, neurosurgery, robotic surgery, JCI hospital, emergency care, health screenings, AuraCare, medical center" />
          <link rel="canonical" href="https://www.auracarehospital.com" />
          
          {/* Open Graph Tags */}
          <meta property="og:type" content="website" />
          <meta property="og:title" content="AuraCare | Leading Multi-Speciality Hospital" />
          <meta property="og:description" content="Experience world-class healthcare driven by compassionate clinicians, JCI credentials, and robotic diagnostic systems." />
          <meta property="og:url" content="https://www.auracarehospital.com" />
          <meta property="og:site_name" content="AuraCare" />
          <meta property="og:image" content="https://www.auracarehospital.com/assets/about_hospital.png" />
          
          {/* Twitter Cards */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="AuraCare | Leading Multi-Speciality Hospital" />
          <meta name="twitter:description" content="JCI accredited smart medical campus delivering world-class surgery, diagnostics, and patient hospitality." />
          <meta name="twitter:image" content="https://www.auracarehospital.com/assets/about_hospital.png" />

          {/* JSON-LD Schema Scripts */}
          <script type="application/ld+json">
            {JSON.stringify(organizationSchema)}
          </script>
          <script type="application/ld+json">
            {JSON.stringify(faqSchema)}
          </script>
          <script type="application/ld+json">
            {JSON.stringify(breadcrumbSchema)}
          </script>
        </Helmet>

        {/* Home Screen Component */}
        <Home />
      </div>
    </HelmetProvider>
  );
}

export default App;
