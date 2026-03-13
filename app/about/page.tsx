"use client";

import { motion } from "framer-motion";
import {
  Users,
  GraduationCap,
  Briefcase,
  Trophy,
  Baby,
  Users2,
  ShoppingBag,
  Film,
  Utensils,
  PartyPopper,
  BookOpen,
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

export default function AboutPage() {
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
          <li><a href="/about" className="active">About</a></li>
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

      {/* ABOUT HERO */}
      <section className="hero" style={{ height: '70vh', minHeight: '500px' }}>
        <div className="hero-inner" style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center', minHeight: 'unset', maxHeight: 'unset' }}>
          <div className="hero-bg" style={{ backgroundImage: 'url("/WhatsApp Image 2026-03-12 at 18.36.08.jpeg")' }}></div>
          <div className="hero-overlay" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.8))' }}></div>
          <div className="hero-content" style={{ maxWidth: '800px', alignItems: 'center' }}>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hero-headline"
            >
              Reimagining Community<br />Entertainment in Emerging India.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hero-subline"
              style={{ maxWidth: '600px' }}
            >
              Building the infrastructure for joy, connection, and growth across the nation's rising cities.
            </motion.p>
          </div>
        </div>
      </section>

      {/* THE CHOWK STORY */}
      <section style={{ padding: '8rem 4rem' }}>
        <div className="about-layout" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
            <span className="section-pill">The Narrative</span>
            <h2 className="section-headline">The Chowk Story</h2>
            <div className="section-sub" style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'rgba(0,0,0,0.8)', marginTop: '2rem' }}>
              <p style={{ marginBottom: '1.5rem' }}>
                The idea behind Chowk was born from a simple observation: while India's Tier-2 and Tier-3 cities are growing at an unprecedented pace, their lifestyle and entertainment infrastructure have lagged behind.
              </p>
              <p style={{ marginBottom: '1.5rem' }}>
                Families in these cities often lack integrated spaces where they can spend quality time together, children lack world-class play zones, and youth are deprived of professional sports and learning facilities.
              </p>
              <p>
                Chowk addresses this gap by creating integrated entertainment ecosystems. We don't just build malls; we build community hubs that provide a high-quality, safe, and engaging environment for everyone to celebrate, connect, and thrive.
              </p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="about-image-stack">
            <img src="/WhatsApp Image 2026-03-12 at 18.36.09 (3).jpeg" alt="Chowk Story" style={{ width: '100%', borderRadius: '40px' }} />
          </motion.div>
        </div>
      </section>

      {/* VALUES */}
      <section style={{ background: 'var(--cream)', padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-pill">Our Core</span>
            <h2 className="section-headline">What Chowk Stands For</h2>
          </motion.div>
          <div className="cards-grid">
            {[
              { title: 'Community', desc: 'Putting people at the heart of everything we design.' },
              { title: 'Accessibility', desc: 'Bringing premium experiences to every corner of emerging India.' },
              { title: 'Innovation', desc: 'Constantly evolving our entertainment and infrastructure models.' },
              { title: 'Entertainment', desc: 'Delivering joy through curated and diverse experiences.' },
              { title: 'Local Empowerment', desc: 'Creating opportunities for local talent, entrepreneurs, and athletes.' }
            ].map((v, i) => (
              <motion.div key={i} variants={fadeInUp} className="card">
                <div className="card-title">{v.title}</div>
                <div className="card-desc">{v.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section style={{ padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{ marginBottom: '4rem' }}>
            <span className="section-pill">User Personas</span>
            <h2 className="section-headline">Who Chowk Serves</h2>
          </motion.div>
          <div className="about-stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {[
              { label: 'Families', icon: <Users size={24} /> },
              { label: 'Students', icon: <GraduationCap size={24} /> },
              { label: 'Entrepreneurs', icon: <Briefcase size={24} /> },
              { label: 'Sports Enthusiasts', icon: <Trophy size={24} /> },
              { label: 'Children', icon: <Baby size={24} /> },
              { label: 'Community Groups', icon: <Users2 size={24} /> }
            ].map((item, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="stat-item" style={{ textAlign: 'left', borderLeft: '2px solid var(--black)', paddingLeft: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ color: 'var(--black)' }}>{item.icon}</div>
                <div className="stat-label" style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--black)', opacity: 1, marginBottom: 0 }}>{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS MODEL */}
      <section style={{ background: 'var(--black)', color: 'var(--white)', padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{ marginBottom: '4rem' }}>
            <span className="section-pill" style={{ color: 'var(--white)', borderColor: 'rgba(255,255,255,0.3)' }}>Ecosystem</span>
            <h2 className="section-headline" style={{ color: 'var(--white)' }}>Our Integrated Business Model</h2>
          </motion.div>
          <div className="cards-grid">
            {[
              { title: 'Retail', icon: <ShoppingBag size={24} /> },
              { title: 'Entertainment', icon: <Film size={24} /> },
              { title: 'Sports', icon: <Trophy size={24} /> },
              { title: 'Dining', icon: <Utensils size={24} /> },
              { title: 'Events', icon: <PartyPopper size={24} /> },
              { title: 'Learning', icon: <BookOpen size={24} /> }
            ].map((item, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="card" style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}>
                <div style={{ color: 'var(--white)', marginBottom: '1rem' }}>{item.icon}</div>
                <div className="card-title" style={{ color: 'var(--white)' }}>{item.title}</div>
                <div className="card-desc" style={{ color: 'rgba(255,255,255,0.6)' }}>Integrated into a seamless community experience.</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section style={{ padding: '8rem 4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-pill">The People</span>
            <h2 className="section-headline">Leadership & Promoters</h2>
          </motion.div>
          <div className="cards-grid">
            <motion.div variants={fadeInUp} className="card" style={{ textAlign: 'center' }}>
              <div style={{ width: '120px', height: '120px', background: 'var(--cream)', borderRadius: '50%', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Users size={48} color="var(--black)" opacity={0.2} />
              </div>
              <div className="card-title">Visionary Founders</div>
              <div className="card-desc">Leading with a passion for urban rejuvenation and community impact.</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="card" style={{ textAlign: 'center' }}>
              <div style={{ width: '120px', height: '120px', background: 'var(--cream)', borderRadius: '50%', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Briefcase size={48} color="var(--black)" opacity={0.2} />
              </div>
              <div className="card-title">Strategic Advisors</div>
              <div className="card-desc">Industry veterans shaping the future of entertainment infrastructure.</div>
            </motion.div>
            <motion.div variants={fadeInUp} className="card" style={{ textAlign: 'center' }}>
              <div style={{ width: '120px', height: '120px', background: 'var(--cream)', borderRadius: '50%', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Users2 size={48} color="var(--black)" opacity={0.2} />
              </div>
              <div className="card-title">Leadership Team</div>
              <div className="card-desc">Execution experts bringing the Chowk vision to life on the ground.</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* GROWTH VISION */}
      <section style={{ background: 'var(--cream)', padding: '8rem 4rem' }}>
        <div className="about-layout" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
            <span className="section-pill">Future Ready</span>
            <h2 className="section-headline">Our Growth Vision</h2>
            <div className="section-sub" style={{ marginTop: '2rem' }}>
              <p style={{ marginBottom: '1.5rem' }}>Our expansion plan targets the most promising emerging cities in India, where the demand for quality lifestyle infrastructure is highest.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div><strong>• Target Cities:</strong> Tier-2 & Tier-3 urban growth hubs across India.</div>
                <div><strong>• Development Strategy:</strong> Rapid execution through smart, modular design.</div>
                <div><strong>• Investment Model:</strong> Sustainable value creation for all stakeholders.</div>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="about-image-stack">
            <img src="/WhatsApp Image 2026-03-12 at 18.36.10.jpeg" alt="Growth Vision" style={{ width: '100%', borderRadius: '40px' }} />
          </motion.div>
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
