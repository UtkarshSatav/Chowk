"use client";

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingBag, 
  Film, 
  Utensils, 
  Gamepad2, 
  Trophy, 
  BookOpen, 
  PartyPopper, 
  ChevronRight, 
  ArrowRight, 
  Star, 
  Check, 
  Facebook, 
  Linkedin, 
  Twitter 
} from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  useEffect(() => {
    // Team scroll pause on hover
    const teamScroll = document.getElementById('teamScroll');
    if (teamScroll) {
      const handleMouseEnter = () => { teamScroll.style.animationPlayState = 'paused'; };
      const handleMouseLeave = () => { teamScroll.style.animationPlayState = 'running'; };
      teamScroll.addEventListener('mouseenter', handleMouseEnter);
      teamScroll.addEventListener('mouseleave', handleMouseLeave);
      return () => {
        teamScroll.removeEventListener('mouseenter', handleMouseEnter);
        teamScroll.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, []);

  return (
    <>
      {/* NAV */}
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

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-inner">
          <div className="hero-bg"></div>
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hero-headline"
            >
              Celebrate. Connect.<br />Create Memories.
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h3 className="hero-subline-strong" style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--white)', fontWeight: 500 }}>
                India’s Next-Generation Family Entertainment Destination.
              </h3>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hero-subline"
              style={{ marginTop: '0' }}
            >
              A dynamic ecosystem where entertainment, shopping, sports, learning, and celebration come together under one roof.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="hero-ctas"
              style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
            >
              <a href="/about" className="btn-primary">
                Explore Chowk
                <span className="btn-primary-arrow" style={{ marginLeft: '10px' }}>
                  <ArrowRight size={20} />
                </span>
              </a>
              <a href="/contact" className="btn-secondary">
                Partner With Us
              </a>
              <a href="/infrastructure" className="btn-secondary" style={{ background: 'rgba(255,255,255,0.1)', border: 'none' }}>
                Discover Locations
              </a>
            </motion.div>
          </div>
          <div className="hero-badge">
            <div className="hero-avatars">
              <div className="hero-avatar"><img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Visitor 1" /></div>
              <div className="hero-avatar"><img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Visitor 2" /></div>
              <div className="hero-avatar"><img src="https://randomuser.me/api/portraits/women/26.jpg" alt="Visitor 3" /></div>
              <div className="hero-avatar"><img src="https://randomuser.me/api/portraits/men/85.jpg" alt="Visitor 4" /></div>
            </div>
            <div className="hero-badge-text">
              <div className="hero-badge-title">Community Driven</div>
              <div className="hero-badge-stars" style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <div style={{ display: 'flex', color: '#FFD700' }}>
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                </div>
                <span style={{ fontSize: '0.75rem', marginLeft: '4px' }}>5 / 5</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS CHOWK */}
      <section id="what-is-chowk" style={{ padding: '8rem 4rem' }}>
        <div className="about-layout" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <span className="section-pill">Introduction</span>
            <h2 className="section-headline">One Place For Every Need, Want, and Social Experience</h2>
            <p className="section-sub" style={{ fontSize: '1.25rem', lineHeight: '1.6', color: 'rgba(0,0,0,0.7)', marginTop: '2rem' }}>
              Chowk is an integrated destination that brings together entertainment, retail, sports, dining, and community experiences within a single vibrant environment. Designed for emerging cities, it transforms everyday spaces into lively hubs of activity.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="about-image-stack"
          >
            <div className="about-main-img" style={{ height: '400px', borderRadius: '40px', overflow: 'hidden' }}>
              <img src="/WhatsApp Image 2026-03-12 at 18.36.08 (1).jpeg" alt="Chowk Concept" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE ECOSYSTEM */}
      <section id="services" style={{ background: 'var(--cream)' }}>
        <div style={{ padding: '4rem 0' }}>
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <span className="section-pill">Experience Ecosystem</span>
            <h2 className="section-headline text-center">Explore Everything<br />Chowk Has to Offer</h2>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="cards-grid"
            style={{ maxWidth: '1200px', margin: '0 auto' }}
          >
            {[
              { icon: <ShoppingBag size={32} />, title: 'Shopping', desc: 'Curated retail experiences featuring both global brands and local convenience.' },
              { icon: <Film size={32} />, title: 'Cinema', desc: 'Premium movie-watching with state-of-the-art visuals and surround sound.' },
              { icon: <Utensils size={32} />, title: 'Food Court & Restaurants', desc: 'A diverse culinary landscape from local delicacies to global flavors.' },
              { icon: <Gamepad2 size={32} />, title: 'Gaming Zone', desc: 'Endless fun with arcade classics and modern virtual reality experiences.' },
              { icon: <Trophy size={32} />, title: 'Sports Academies', desc: 'Professional training and fitness facilities for emerging talent.' },
              { icon: <BookOpen size={32} />, title: 'Learning & Training', desc: 'A hub for skill development, soft skills, and coaching programs.' },
              { icon: <PartyPopper size={32} />, title: 'Events & Celebrations', desc: 'The perfect venue for birthdays, corporate events, and community festivals.' }
            ].map((item, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="card">
                <div className="card-icon" style={{ color: 'var(--black)' }}>{item.icon}</div>
                <div className="card-text-wrap">
                  <div className="card-title">{item.title}</div>
                  <div className="card-desc" style={{ marginBottom: '1rem' }}>{item.desc}</div>
                  <a href="/services" style={{ color: 'var(--black)', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none', borderBottom: '1px solid var(--black)' }}>Learn More</a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY CHOWK */}
      <section id="why-chowk" style={{ padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            style={{ marginBottom: '4rem' }}
          >
            <span className="section-pill">Why Chowk</span>
            <h2 className="section-headline">Key Differentiators</h2>
          </motion.div>
          <div className="about-stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <motion.div variants={fadeInUp}>
              <div className="about-stat-num" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Experience First Design</div>
              <div className="about-stat-label" style={{ opacity: 0.7 }}>Unlike traditional malls, Chowk focuses on activities and engagement.</div>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <div className="about-stat-num" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Built for Emerging Cities</div>
              <div className="about-stat-label" style={{ opacity: 0.7 }}>Designed for Tier-2 & Tier-3 urban growth points.</div>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <div className="about-stat-num" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Community-Driven</div>
              <div className="about-stat-label" style={{ opacity: 0.7 }}>A hub for sports, events, learning, and social life for all ages.</div>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <div className="about-stat-num" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Smart Infrastructure</div>
              <div className="about-stat-label" style={{ opacity: 0.7 }}>Efficient design with modular infrastructure for fast scale.</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INFRASTRUCTURE SNAPSHOT */}
      <section id="infrastructure" style={{ background: 'var(--cream)', padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="props-header"
          >
            <div>
              <span className="section-pill">Infrastructure Snapshot</span>
              <h2 className="section-headline">Modern Design meets<br />Comfort & Convenience</h2>
            </div>
            <a href="/infrastructure" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--black)', fontSize: '0.875rem', textDecoration: 'none', opacity: 0.5, whiteSpace: 'nowrap' }}>
              Learn More <ArrowRight size={14} />
            </a>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="props-grid"
          >
            {[
              { img: '/WhatsApp Image 2026-03-12 at 18.36.08 (1).jpeg', badge: 'Architectural Landmark', title: 'Modern Architecture', desc: 'Iconic facades that transform the city skyline.' },
              { img: '/WhatsApp Image 2026-03-12 at 18.36.09 (1).jpeg', badge: 'Spacious Interiors', title: 'Walkways', desc: 'Spacious and elegant corridors for a comfortable stroll.' },
              { img: '/WhatsApp Image 2026-03-12 at 18.36.08.jpeg', badge: 'Smart Parking', title: 'Seamless Access', desc: 'Advanced parking systems for a hassle-free visit.' },
              { img: '/WhatsApp Image 2026-03-12 at 18.36.09 (2).jpeg', badge: 'High-Tech', title: 'Entertainment Infra', desc: 'World-class tech for cinema and gaming zones.' }
            ].map((item, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="prop-card">
                <div className="prop-img-wrap">
                  <img src={item.img} alt={item.title} />
                  <span className="prop-badge">{item.badge}</span>
                </div>
                <div className="prop-info">
                  <span className="prop-name">{item.title}</span>
                  <div className="prop-details">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* IMPACT METRICS */}
      <section id="impact" style={{ padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
            <span className="section-pill">Impact Metrics</span>
            <h2 className="section-headline" style={{ marginBottom: '4rem' }}>Chowk By The Numbers</h2>
          </motion.div>
          <div className="hero-stats" style={{ color: 'var(--black)', justifyContent: 'center' }}>
            <motion.div variants={fadeInUp} className="stat-item" style={{ color: 'var(--black)' }}>
              <div className="stat-number" style={{ color: 'var(--black)' }}>10+</div>
              <div className="stat-label" style={{ color: 'rgba(0,0,0,0.5)' }}>Cities Planned</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="stat-item" style={{ color: 'var(--black)' }}>
              <div className="stat-number" style={{ color: 'var(--black)' }}>5K+</div>
              <div className="stat-label" style={{ color: 'rgba(0,0,0,0.5)' }}>Visitors Per Day</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="stat-item" style={{ color: 'var(--black)' }}>
              <div className="stat-number" style={{ color: 'var(--black)' }}>25+</div>
              <div className="stat-label" style={{ color: 'rgba(0,0,0,0.5)' }}>Entertainment Experiences</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="stat-item" style={{ color: 'var(--black)' }}>
              <div className="stat-number" style={{ color: 'var(--black)' }}>100+</div>
              <div className="stat-label" style={{ color: 'rgba(0,0,0,0.5)' }}>Partner Brands</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PARTNER OPPORTUNITY */}
      <section id="partners" className="contact-section">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="contact-inner"
        >
          <span className="section-pill" style={{ background: 'rgba(255,255,255,0.2)', borderColor: 'rgba(255,255,255,0.3)', color: 'var(--white)' }}>Investor / Partner</span>
          <h2 className="contact-headline">Build the Future of<br />Entertainment Infrastructure</h2>
          <div style={{ margin: '2rem 0', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'var(--white)' }}>
              <Check size={18} className="text-white" strokeWidth={3} /> Franchise opportunities in emerging India
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'var(--white)' }}>
              <Check size={18} className="text-white" strokeWidth={3} /> Value-driven real estate partnerships
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'var(--white)' }}>
              <Check size={18} className="text-white" strokeWidth={3} /> Strategic brand collaborations
            </div>
          </div>
          <a href="/contact?type=partner" className="btn-primary">Partner With Us</a>
        </motion.div>
      </section>

      {/* NEWS / INSIGHTS */}
      <section id="insights" style={{ padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{ marginBottom: '4rem' }}>
            <span className="section-pill">News & Insights</span>
            <h2 className="section-headline">Latest from the<br />Chowk Ecosystem</h2>
          </motion.div>
          <div className="cards-grid">
            <motion.div whileHover={{ y: -10 }} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <img src="/WhatsApp Image 2026-03-12 at 18.36.09 (2).jpeg" style={{ width: '100%', height: '200px', objectFit: 'cover' }} alt="News 1" />
              <div style={{ padding: '2rem' }}>
                <div className="card-title">Multiplex Evolution</div>
                <div className="card-desc">How integrated entertainment screens are changing the way India watches movies.</div>
              </div>
            </motion.div>
            <motion.div whileHover={{ y: -10 }} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <img src="/WhatsApp Image 2026-03-12 at 18.36.10.jpeg" style={{ width: '100%', height: '200px', objectFit: 'cover' }} alt="News 2" />
              <div style={{ padding: '2rem' }}>
                <div className="card-title">Sports Academies</div>
                <div className="card-desc">Fueling the next generation of athletes in emerging towns across the nation.</div>
              </div>
            </motion.div>
            <motion.div whileHover={{ y: -10 }} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <img src="/WhatsApp Image 2026-03-12 at 18.36.09.jpeg" style={{ width: '100%', height: '200px', objectFit: 'cover' }} alt="News 3" />
              <div style={{ padding: '2rem' }}>
                <div className="card-title">Entertainment Economy</div>
                <div className="card-desc">Understanding the ripple effect of FECs on local urban development.</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="final-cta" style={{ background: 'linear-gradient(180deg, #1a1a1a 0%, #252525 100%)', padding: '10rem 4rem', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
          <h2 className="section-headline" style={{ color: 'var(--white)', marginBottom: '2rem' }}>Join the Chowk Ecosystem</h2>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/contact?type=partner" className="btn-primary">Become a Partner</a>
            <a href="/infrastructure" className="btn-secondary">Explore Locations</a>
            <a href="/contact" className="btn-secondary" style={{ background: 'rgba(255,255,255,0.1)', border: 'none' }}>Contact Us</a>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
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
