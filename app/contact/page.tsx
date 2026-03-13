"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Map,
  ChevronRight,
  Facebook,
  Linkedin,
  Twitter,
  ArrowRight
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8 }
};

export default function ContactPage() {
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
          <li><a href="/vision">Vision</a></li>
          <li><a href="/contact" className="active">Contact</a></li>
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

      {/* MINIMAL CONTACT HERO */}
      <section className="hero" style={{ height: '50vh', minHeight: '400px', background: 'var(--cream)' }}>
        <div className="hero-inner" style={{ background: 'transparent', alignItems: 'center', justifyContent: 'center', textAlign: 'center', minHeight: 'unset', maxHeight: 'unset' }}>
          <div className="hero-content" style={{ maxWidth: '800px', alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              style={{ marginBottom: '2rem' }}
            >
              <span className="section-pill" style={{ color: 'var(--black)', borderColor: 'rgba(0,0,0,0.1)' }}>Get in Touch</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hero-headline"
              style={{ color: 'var(--black)', fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              Let's Create<br />Memories Together
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hero-subline"
              style={{ color: 'rgba(0,0,0,0.6)', maxWidth: '600px', margin: '1.5rem auto 0' }}
            >
              We're building the future of community entertainment. Reach out to join our ecosystem as a partner, investor, or brand.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="contact-main" style={{ padding: '8rem 4rem', background: 'var(--white)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '6rem' }}>
            
            {/* LEFT SIDE: INFO */}
            <motion.div variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
              <h2 className="section-headline" style={{ fontSize: '2.5rem', marginBottom: '3rem', color: 'var(--black)' }}>Contact Details</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                <div style={{ display: 'flex', gap: '2rem' }}>
                  <div style={{ width: '64px', height: '64px', background: 'var(--cream)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--black)', flexShrink: 0 }}>
                    <Mail size={28} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.4, marginBottom: '0.5rem', fontWeight: 600 }}>Email Address</h4>
                    <p style={{ fontSize: '1.5rem', fontWeight: 400 }}>contact@chowk.co.in</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '2rem' }}>
                  <div style={{ width: '64px', height: '64px', background: 'var(--cream)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--black)', flexShrink: 0 }}>
                    <Phone size={28} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.4, marginBottom: '0.5rem', fontWeight: 600 }}>Phone Line</h4>
                    <p style={{ fontSize: '1.5rem', fontWeight: 400 }}>+91 9650405561</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '2rem' }}>
                  <div style={{ width: '64px', height: '64px', background: 'var(--cream)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--black)', flexShrink: 0 }}>
                    <MapPin size={28} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.4, marginBottom: '0.5rem', fontWeight: 600 }}>Corporate Hub</h4>
                    <p style={{ fontSize: '1.25rem', fontWeight: 400, lineHeight: 1.4 }}>Emerging India,<br />Modern Hubs Technology Platform</p>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '5rem', paddingTop: '4rem', borderTop: '1px solid var(--border)' }}>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.4, marginBottom: '1.5rem', fontWeight: 600 }}>Social Connections</h4>
                <div className="footer-socials" style={{ justifyContent: 'flex-start', gap: '1rem' }}>
                  <motion.a whileHover={{ y: -5 }} className="social-btn" href="#" style={{ background: 'var(--cream)', color: 'var(--black)', borderColor: 'transparent' }}>
                    <Facebook size={20} />
                  </motion.a>
                  <motion.a whileHover={{ y: -5 }} className="social-btn" href="#" style={{ background: 'var(--cream)', color: 'var(--black)', borderColor: 'transparent' }}>
                    <Linkedin size={20} />
                  </motion.a>
                  <motion.a whileHover={{ y: -5 }} className="social-btn" href="#" style={{ background: 'var(--cream)', color: 'var(--black)', borderColor: 'transparent' }}>
                    <Twitter size={20} />
                  </motion.a>
                </div>
              </div>
            </motion.div>

            {/* RIGHT SIDE: FORM */}
            <motion.div 
              variants={fadeInUp} 
              initial="initial" 
              whileInView="whileInView" 
              viewport={{ once: true }}
              style={{ background: 'var(--cream)', padding: '5rem', borderRadius: '48px' }}
            >
              <h3 style={{ fontSize: '2rem', marginBottom: '3rem', fontFamily: 'var(--font-display)', fontWeight: 300, textTransform: 'uppercase' }}>Inquiry Form</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                <div className="form-field" style={{ borderBottomColor: 'rgba(0,0,0,0.1)' }}>
                  <input type="text" placeholder="Full Name" style={{ background: 'transparent', padding: '1.5rem 0', fontSize: '1.1rem', color: 'var(--black)' }} />
                </div>
                <div className="form-field" style={{ borderBottomColor: 'rgba(0,0,0,0.1)' }}>
                  <input type="email" placeholder="Work Email" style={{ background: 'transparent', padding: '1.5rem 0', fontSize: '1.1rem', color: 'var(--black)' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                  <div className="form-field" style={{ borderBottomColor: 'rgba(0,0,0,0.1)' }}>
                    <input type="tel" placeholder="Phone" style={{ background: 'transparent', padding: '1.5rem 0', fontSize: '1.1rem', color: 'var(--black)' }} />
                  </div>
                  <div className="form-field" style={{ borderBottomColor: 'rgba(0,0,0,0.1)' }}>
                    <input type="text" placeholder="City" style={{ background: 'transparent', padding: '1.5rem 0', fontSize: '1.1rem', color: 'var(--black)' }} />
                  </div>
                </div>
                <div className="form-field" style={{ borderBottomColor: 'rgba(0,0,0,0.1)' }}>
                  <select style={{ width: '100%', padding: '1.5rem 0', background: 'transparent', border: 'none', color: 'var(--black)', fontSize: '1.1rem', appearance: 'none', cursor: 'pointer' }}>
                    <option value="" disabled selected>Nature of Inquiry</option>
                    <option value="partner">Partnership Opportunity</option>
                    <option value="franchise">Franchise Interest</option>
                    <option value="brand">Brand Collaboration</option>
                    <option value="investor">Investor Relations</option>
                    <option value="general">General Support</option>
                  </select>
                </div>
                <div className="form-field" style={{ borderBottomColor: 'rgba(0,0,0,0.1)' }}>
                  <textarea rows={4} placeholder="Your Message" style={{ background: 'transparent', padding: '1.5rem 0', fontSize: '1.1rem', color: 'var(--black)', resize: 'none' }}></textarea>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary"
                  style={{ background: 'var(--black)', color: 'var(--white)', width: '100%', padding: '1.5rem', fontSize: '1.1rem', marginTop: '1rem' }}
                >
                  Submit Inquiry
                  <ArrowRight size={20} style={{ marginLeft: '12px' }} />
                </motion.button>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section style={{ height: '500px', background: 'var(--cream)', margin: '0 4rem 4rem', borderRadius: '48px', overflow: 'hidden' }}>
        <iframe 
          src="https://maps.google.com/maps?q=Red%20Roof%20Resort%2C%20Lansdowne&t=&z=13&ie=UTF8&iwloc=&output=embed" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
        ></iframe>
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
