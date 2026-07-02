import React from 'react';
import { motion } from 'framer-motion';
import { FaHeartbeat, FaBrain, FaBone, FaUserMd } from 'react-icons/fa';
import './Blogs.css';

const BLOGS_DATA = [
  {
    category: 'Cardiology',
    icon: <FaHeartbeat />,
    title: 'Preventing Heart Attacks: 5 Vital Dietary Adjustments',
    desc: 'Simple adjustments in sodium, saturated fats, and fiber intake can significantly reduce arterial plaque buildup and blood pressure.',
    date: 'June 28, 2026',
    readTime: '5 min read',
    author: 'Dr. Adrian Sterling',
    qual: 'Chief of Cardiology'
  },
  {
    category: 'Neurology',
    icon: <FaBrain />,
    title: 'Recognizing Stroke Symptoms: The FAST Response Protocol',
    desc: 'Understand the critical FAST clinical signs: Face drooping, Arm weakness, Speech difficulty, and Time to call emergency ambulance lines.',
    date: 'June 15, 2026',
    readTime: '4 min read',
    author: 'Dr. Elena Rostova',
    qual: 'Director of Neurosurgery'
  },
  {
    category: 'Orthopaedics',
    icon: <FaBone />,
    title: 'How Robotics Reduces Recovery Times in Joint Replacements',
    desc: 'An in-depth review of how intraoperative computer mapping allows surgeons to match implants with 0.1mm alignment accuracy.',
    date: 'May 30, 2026',
    readTime: '6 min read',
    author: 'Dr. Marcus Vance',
    qual: 'Lead Orthopedic Surgeon'
  }
];

export default function Blogs() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  return (
    <section id="blogs" className="section blogs-section" aria-label="Medical Blogs and Health Tips">
      <div className="container">

        <div className="section-title-wrapper">
          <span className="section-tag">Health Insights</span>
          <h2 className="section-title">Latest Medical Blogs & Articles</h2>
          <p className="section-desc">
            Stay informed with clinical tips, healthcare reports, and lifestyle guidelines authored directly by our medical board.
          </p>
        </div>

        <motion.div 
          className="blogs-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {BLOGS_DATA.map((post, idx) => (
            <motion.div 
              key={idx} 
              className="blog-card"
              variants={cardVariants}
            >
              <div className="blog-header">
                <div className="blog-header-fallback" aria-hidden="true">
                  {post.icon}
                </div>
                <span className="blog-tag">{post.category}</span>
              </div>

              <div className="blog-body">
                <div className="blog-meta">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-desc">{post.desc}</p>
                
                <div className="blog-footer">
                  <div className="blog-author-avatar" aria-hidden="true">
                    <FaUserMd />
                  </div>
                  <div className="blog-author-info">
                    <h5>{post.author}</h5>
                    <p>{post.qual}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
