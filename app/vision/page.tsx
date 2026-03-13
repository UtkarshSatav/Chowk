"use client";

import { motion } from "framer-motion";
import { 
  MapPin, 
  Trophy, 
  Users, 
  TrendingUp, 
  Heart, 
  ChevronRight, 
  Facebook, 
  Linkedin, 
  Twitter 
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8 }
};

export default function VisionPage() {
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
          <li><a href="/services">Services</a></li>
          <li><a href="/infrastructure">Infrastructure</a></li>
          <li><a href="/vision" className="active">Vision</a></li>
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
          <div className="hero-bg" style={{ backgroundImage: 'url("/WhatsApp Image 2026-03-12 at 18.36.09 (1).jpeg")' }}></div>
          <div className="hero-overlay" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.8))' }}></div>
          <div className="hero-content" style={{ maxWidth: '800px', alignItems: 'center' }}>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="hero-headline"
            >
              Building India’s Most Vibrant<br />Community Infrastructure
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hero-subline"
              style={{ maxWidth: '600px' }}
            >
              To build India’s most vibrant community entertainment infrastructure network, rejuvenating cities and empowering lives.
            </motion.p>
          </div>
        </div>
      </section>

      {/* STRATEGY */}
      <section style={{ padding: '8rem 4rem' }}>
        <div className="about-layout" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
            <span className="section-pill">Market Insight</span>
            <h2 className="section-headline">The Future of<br />Entertainment Cities</h2>
            <div className="section-sub" style={{ marginTop: '2rem' }}>
              <p style={{ marginBottom: '1.5rem' }}>The experience economy is shifting towards emerging urban hubs. As aspirational India grows, the demand for high-quality, family-centric entertainment reaches an all-time high.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div><strong>• Rising Cities:</strong> Harnessing the potential of Tier-2 & Tier-3 urban centers.</div>
                <div><strong>• Experience Economy:</strong> Shifting focus from mere shopping to active engagement.</div>
                <div><strong>• Family Demand:</strong> Providing safe, world-class hubs for all generations.</div>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="about-image-stack">
            <img src="/WhatsApp Image 2026-03-12 at 18.36.08 (1).jpeg" alt="Vision Growth" style={{ width: '100%', borderRadius: '40px' }} />
          </motion.div>
        </div>
      </section>

      {/* LONG TERM GOALS */}
      <section style={{ background: 'var(--cream)', padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-pill">Roadmap</span>
            <h2 className="section-headline">Chowk’s Long-Term Goals</h2>
          </motion.div>
          <div className="cards-grid">
            {[
              { title: '100+ Destinations', icon: <MapPin size={24} />, desc: 'A pan-India network of vibrant community centers.' },
              { title: 'Sports Ecosystem', icon: <Trophy size={24} />, desc: 'Developing professional pathway for local talent.' },
              { title: 'Youth Engagement Hubs', icon: <Users size={24} />, desc: 'Creating safe spaces for learning, skill-building, and social growth.' }
            ].map((v, i) => (
              <motion.div key={i} variants={fadeInUp} className="card">
                <div style={{ color: 'var(--black)', marginBottom: '1rem' }}>{v.icon}</div>
                <div className="card-title">{v.title}</div>
                <div className="card-desc">{v.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section style={{ padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{ marginBottom: '4rem' }}>
            <span className="section-pill">Transformation</span>
            <h2 className="section-headline">Our Double Impact</h2>
          </motion.div>
          <div className="about-layout" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4rem' }}>
            <motion.div variants={fadeInUp}>
              <div style={{ color: 'var(--black)', marginBottom: '1.5rem' }}>
                <TrendingUp size={48} strokeWidth={1.5} />
              </div>
              <h3 className="section-headline" style={{ fontSize: '2rem' }}>Economic Impact</h3>
              <p className="card-desc" style={{ marginTop: '1rem' }}>Chowk drives local economies through employment generation, support for local entrepreneurship, and boosting regional tourism potential.</p>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <div style={{ color: 'var(--black)', marginBottom: '1.5rem' }}>
                <Heart size={48} strokeWidth={1.5} />
              </div>
              <h3 className="section-headline" style={{ fontSize: '2rem' }}>Community Impact</h3>
              <p className="card-desc" style={{ marginTop: '1rem' }}>We foster social cohesion by promoting youth development, sports participation, and vibrant cultural engagement in every city we enter.</p>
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
