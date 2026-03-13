"use client";

import { motion } from "framer-motion";
import { Film, Utensils, ShoppingBag, Trophy, BookOpen, PartyPopper, ChevronRight, Facebook, Linkedin, Twitter } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8 }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } }
};

export default function ServicesPage() {
  const services = [
    {
      title: "Entertainment",
      items: ["Multiplex Cinemas", "Gaming Arcades", "VR Experiences", "Kids Entertainment"],
      icon: <Film size={32} />
    },
    {
      title: "Dining & Food Courts",
      items: ["Themed Restaurants", "Artisanal Cafes", "Local Cuisines", "Quick Service (QSR)"],
      icon: <Utensils size={32} />
    },
    {
      title: "Retail Spaces",
      items: ["High-Street Fashion", "Lifestyle Brands", "Local Artisan Boutiques", "Convenience Stores"],
      icon: <ShoppingBag size={32} />
    },
    {
      title: "Sports Academies",
      items: ["Basketball Courts", "Badminton Arenas", "Martial Arts Studios", "Fitness Training"],
      icon: <Trophy size={32} />
    },
    {
      title: "Learning & Training",
      items: ["Skill Development", "Soft Skill Programs", "Coaching Academies", "Hobby Classes"],
      icon: <BookOpen size={32} />
    },
    {
      title: "Events & Celebrations",
      items: ["Birthday Party Zones", "Corporate Event Spaces", "Community Festivals", "Sports Tournaments"],
      icon: <PartyPopper size={32} />
    }
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <a href="/" className="nav-logo">
          <span className="nav-logo-text">Chowk</span>
        </a>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/services" className="active">Services</a></li>
          <li><a href="/infrastructure">Infrastructure</a></li>
          <li><a href="/vision">Vision</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
        <a href="/contact" className="nav-cta">
          <motion.span 
            className="nav-cta-dot"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          ></motion.span>
          Experience More
          <span className="nav-cta-arrow">
            <ChevronRight size={18} />
          </span>
        </a>
      </motion.nav>

      <section className="hero" style={{ height: '70vh', minHeight: '500px' }}>
        <div className="hero-inner" style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center', minHeight: 'unset', maxHeight: 'unset' }}>
          <div className="hero-bg" style={{ backgroundImage: 'url("/WhatsApp Image 2026-03-12 at 18.36.09 (2).jpeg")' }}></div>
          <div className="hero-overlay" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.8))' }}></div>
          <div className="hero-content" style={{ maxWidth: '800px', alignItems: 'center' }}>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="hero-headline"
            >
              The Chowk Ecosystem
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hero-subline"
              style={{ maxWidth: '600px' }}
            >
              Discover a diverse world of entertainment, retail, and community engagement tailored for the modern Indian family.
            </motion.p>
          </div>
        </div>
      </section>

      <section style={{ padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{ marginBottom: '4rem', textAlign: 'center' }}>
            <span className="section-pill">Our Offerings</span>
            <h2 className="section-headline">Experience Ecosystem</h2>
          </motion.div>
          <motion.div variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="cards-grid">
            {services.map((service, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="card" style={{ padding: '2rem' }}>
                <div className="card-icon" style={{ marginBottom: '1.5rem', color: 'var(--black)' }}>{service.icon}</div>
                <h3 className="card-title" style={{ fontSize: '1.5rem', marginBottom: '1.25rem' }}>{service.title}</h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {service.items.map((item, i) => (
                    <li key={i} style={{ marginBottom: '0.6rem', color: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem' }}>
                      <span style={{ color: 'var(--black)', fontWeight: 'bold' }}>•</span> {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* BUSINESS OPPORTUNITIES */}
      <section style={{ background: 'var(--cream)', padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-pill">Partnerships</span>
            <h2 className="section-headline">Business Opportunities</h2>
          </motion.div>
          <div className="cards-grid">
            <motion.div variants={fadeInUp} className="card">
              <div className="card-title">Franchise Spaces</div>
              <div className="card-desc">Own and operate a verified Chowk micro-destination in your city.</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="card">
              <div className="card-title">Retail Leasing</div>
              <div className="card-desc">Bring your brand to the most happening family centres in emerging India.</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="card">
              <div className="card-title">Sports Academy Partnership</div>
              <div className="card-desc">Collaborate with us to run professional training facilities.</div>
            </motion.div>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-left">
          <a href="/" className="footer-logo">
            <span className="footer-logo-text">Chowk</span>
          </a>
          <div className="footer-info">
            <span>+91 9650405561</span>
            <span>contact@chowk.co.in</span>
            <span>Emerging India, Modern Hubs</span>
          </div>
        </div>
        <div className="footer-right">
          <div className="footer-socials">
            <motion.a whileHover={{ y: -5 }} className="social-btn" href="#">
              <Facebook size={20} />
            </motion.a>
            <motion.a whileHover={{ y: -5 }} className="social-btn" href="#">
              <Linkedin size={20} />
            </motion.a>
            <motion.a whileHover={{ y: -5 }} className="social-btn" href="#">
              <Twitter size={20} />
            </motion.a>
          </div>
          <span className="footer-copy">© Copyright 2026. All Rights Reserved by Chowk</span>
        </div>
      </footer>
    </>
  );
}
