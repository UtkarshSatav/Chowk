"use client";

import { motion } from "framer-motion";
import { 
  Building2, 
  Trees, 
  LayoutTemplate, 
  Maximize, 
  Ticket, 
  Monitor, 
  CalendarDays, 
  ShieldCheck, 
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

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } }
};

export default function InfrastructurePage() {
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
          <li><a href="/infrastructure" className="active">Infrastructure</a></li>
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
          <div className="hero-bg" style={{ backgroundImage: 'url("/WhatsApp Image 2026-03-12 at 18.36.08 (1).jpeg")' }}></div>
          <div className="hero-overlay" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.8))' }}></div>
          <div className="hero-content" style={{ maxWidth: '800px', alignItems: 'center' }}>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hero-headline"
            >
              Smart Infrastructure for<br />Vibrant Communities
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hero-subline"
              style={{ maxWidth: '600px' }}
            >
              Engineering spaces that balance modular speed with timeless architectural excellence.
            </motion.p>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section style={{ padding: '8rem 4rem' }}>
        <div className="about-layout" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
            <span className="section-pill">Our Core Philosophy</span>
            <h2 className="section-headline">Design Philosophy</h2>
            <div className="about-stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', marginTop: '3rem' }}>
              <motion.div variants={fadeInUp}>
                <div className="about-stat-num" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Modular Construction</div>
                <div className="about-stat-label">Smart, component-based assembly for maximum flexibility.</div>
              </motion.div>
              <motion.div variants={fadeInUp}>
                <div className="about-stat-num" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Fast Development</div>
                <div className="about-stat-label">Rapid deployment models to rejuvenate cities in record time.</div>
              </motion.div>
              <motion.div variants={fadeInUp}>
                <div className="about-stat-num" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Cost Efficiency</div>
                <div className="about-stat-label">Value-engineered solutions that don't compromise on quality.</div>
              </motion.div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="about-image-stack">
            <img src="/WhatsApp Image 2026-03-12 at 18.36.08 (1).jpeg" alt="Infrastructure Philosophy" style={{ width: '100%', borderRadius: '40px' }} />
          </motion.div>
        </div>
      </section>

      {/* ARCHITECTURAL FEATURES */}
      <section style={{ background: 'var(--cream)', padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-pill">Design Elements</span>
            <h2 className="section-headline">Architectural Features</h2>
          </motion.div>
          <div className="cards-grid">
            {[
              { title: 'Modern Architecture', icon: <Building2 size={24} />, desc: 'Vibrant, iconic facades that serve as city landmarks.' },
              { title: 'Large Open Plazas', icon: <Trees size={24} />, desc: 'Spaces designed for airiness, comfort, and community events.' },
              { title: 'Integrated Zones', icon: <LayoutTemplate size={24} />, desc: 'Seamless mapping of retail, food, and fun for natural flow.' },
              { title: 'Flexible Event Spaces', icon: <Maximize size={24} />, desc: 'Modular halls and plazas that adapt to festivals or tournaments.' }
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

      {/* FACILITIES */}
      <section style={{ padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{ marginBottom: '4rem' }}>
            <span className="section-pill">The Hub</span>
            <h2 className="section-headline">World-Class Facilities</h2>
          </motion.div>
          <div className="about-stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            {['Multiplex Cinema', 'Sports Arenas', 'Themed Food Courts', 'Gaming Zones', 'Event Halls', 'Smart Parking'].map((item, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="stat-item" style={{ textAlign: 'left', borderLeft: '2px solid var(--black)', paddingLeft: '1.5rem' }}>
                <div className="stat-label" style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--black)', opacity: 1 }}>{item}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section style={{ background: 'var(--black)', color: 'var(--white)', padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-pill" style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'var(--white)' }}>Smart Systems</span>
            <h2 className="section-headline" style={{ color: 'var(--white)' }}>Technology Integration</h2>
          </motion.div>
          <div className="cards-grid">
            {[
              { title: 'Smart Ticketing', icon: <Ticket size={24} />, desc: 'Seamless digital access across all entertainment zones.' },
              { title: 'Digital Displays', icon: <Monitor size={24} />, desc: 'Interactive signage and high-impact digital storytelling.' },
              { title: 'Booking Systems', icon: <CalendarDays size={24} />, desc: 'App-based court and experience reservations.' },
              { title: 'Security Systems', icon: <ShieldCheck size={24} />, desc: 'Advanced surveillance and rapid response protocols.' }
            ].map((v, i) => (
              <motion.div key={i} variants={fadeInUp} className="card" style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}>
                <div style={{ color: 'var(--white)', marginBottom: '1rem' }}>{v.icon}</div>
                <div className="card-title" style={{ color: 'var(--white)' }}>{v.title}</div>
                <div className="card-desc" style={{ color: 'rgba(255,255,255,0.6)' }}>{v.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section style={{ padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{ marginBottom: '4rem' }}>
            <span className="section-pill">Visuals</span>
            <h2 className="section-headline">Infrastructure Gallery</h2>
          </motion.div>
          <div className="props-grid">
            {[
              { img: '/WhatsApp Image 2026-03-12 at 18.36.08.jpeg', title: 'Internal Plazas' },
              { img: '/WhatsApp Image 2026-03-12 at 18.36.09 (1).jpeg', title: 'Gaming Zones' },
              { img: '/WhatsApp Image 2026-03-12 at 18.36.10.jpeg', title: 'Sports Courts' },
              { img: '/WhatsApp Image 2026-03-12 at 18.36.09 (2).jpeg', title: 'Food Courts' }
            ].map((item, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="prop-card">
                <div className="prop-img-wrap" style={{ height: '300px' }}>
                  <img src={item.img} alt={item.title} />
                </div>
                <div className="prop-info">
                  <span className="prop-name" style={{ textAlign: 'center', width: '100%', display: 'block' }}>{item.title}</span>
                </div>
              </motion.div>
            ))}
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
