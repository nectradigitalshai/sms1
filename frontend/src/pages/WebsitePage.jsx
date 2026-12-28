import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './WebsitePage.css';

const ABOUT_LINKS = [
  { href: '#about', icon: 'fa-building-o', label: 'Who We Are' },
  { href: '#mission', icon: 'fa-bullseye', label: 'Mission & Vision' },
  { href: '#impact', icon: 'fa-shield', label: 'Why Superbond' },
];

const SERVICE_LINKS = [
  { href: '#services', icon: 'fa-briefcase', label: 'Micro Business Loans' },
  { href: '#services', icon: 'fa-users', label: 'Group & Individual Support' },
  { href: '#services', icon: 'fa-calendar', label: 'Flexible EMI Repayment' },
  { href: '#services', icon: 'fa-file-text-o', label: 'Digital Loan Servicing' },
];

const HIGHLIGHTS = [
  {
    icon: 'fa-thumbs-o-up',
    title: 'Simple & Transparent',
    desc: 'Clear schedules, upfront loan terms, and dedicated local guidance at every step.',
  },
  {
    icon: 'fa-calendar',
    title: 'Flexible EMI Plans',
    desc: 'Structured repayment options tailored for small businesses and working households.',
  },
  {
    icon: 'fa-line-chart',
    title: 'Digital Loan Servicing',
    desc: 'Real-time receipts, ledger tracking, and instant branch reporting from one platform.',
  },
];

const SERVICES = [
  {
    icon: 'fa-briefcase',
    title: 'Micro Business Loans',
    desc: 'Working-capital support for retail shops, artisans, and local enterprises ready to grow.',
  },
  {
    icon: 'fa-users',
    title: 'Group & Individual Support',
    desc: 'Responsible lending designed for both self-reliant individuals and community borrowers.',
  },
  {
    icon: 'fa-repeat',
    title: 'Structured EMI Repayment',
    desc: 'Predictable instalment plans with clear principal, interest, and receipt documentation.',
  },
  {
    icon: 'fa-laptop',
    title: 'Transparent Digital Records',
    desc: 'Instant loan cards, sanction letters, NOCs, and verifiable payment acknowledgements.',
  },
];

const PILLARS = [
  {
    icon: 'fa-shield',
    title: 'Transparent Terms',
    desc: 'Every charge, schedule, and balance clearly communicated upfront.',
  },
  {
    icon: 'fa-bolt',
    title: 'Guided Processing',
    desc: 'Streamlined registration, approval, and disbursal workflows.',
  },
  {
    icon: 'fa-map-marker',
    title: 'Branch Presence',
    desc: 'Dedicated teams supporting members across Gorakhpur and Deoria.',
  },
  {
    icon: 'fa-check-circle',
    title: 'Accountable Service',
    desc: 'Accurate digital ledgers and timely receipts on every collection.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Register & Verify',
    desc: 'Submit basic KYC and business details at your nearest branch for guided onboarding.',
  },
  {
    num: '02',
    title: 'Clear Loan Review',
    desc: 'Review your loan plan, EMI schedule, and sanction documentation with zero guesswork.',
  },
  {
    num: '03',
    title: 'Disbursal & Easy EMIs',
    desc: 'Receive funds smoothly and track every instalment with instant payment receipts.',
  },
];

const GALLERY = [
  {
    src: '/Images/website-hero.jpg',
    title: 'Strategic Financial Planning',
    sub: 'Dedicated teams building responsible microfinance workflows.',
  },
  {
    src: '/Images/website-about.jpg',
    title: 'Doorstep Entrepreneur Guidance',
    sub: 'Personal support for growing shops and small enterprises.',
  },
  {
    src: '/Images/website-community.jpg',
    title: 'Community Empowerment',
    sub: 'Helping micro-entrepreneurs plan confident next steps together.',
  },
];

export default function WebsitePage() {
  const { company } = useAuth();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [enquiry, setEnquiry] = useState({ name: '', phone: '', branch: 'Gorakhpur', message: '' });
  const [submittedNote, setSubmittedNote] = useState('');
  const headerRef = useRef(null);

  const brandName = company?.name || 'Superbond Micro Services Foundation';
  const officeAddress =
    company?.address || '2nd Floor, Golghar Commercial Complex, Station Road, Gorakhpur, UP 273001';

  useEffect(() => {
    document.title = brandName;
    document.body.className = '';
  }, [brandName]);

  useEffect(() => {
    function handleOutside(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    function handleKey(e) {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
        setLightbox(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  function closeMenus() {
    setOpenMenu(null);
    setMobileOpen(false);
  }

  function handleEnquirySubmit(e) {
    e.preventDefault();
    if (!enquiry.name.trim() || !enquiry.phone.trim()) return;
    setSubmittedNote(
      `Thank you, ${enquiry.name.trim()}. Your enquiry for the ${enquiry.branch} branch has been noted locally. Please visit your nearest branch office for direct assistance.`
    );
    setEnquiry({ name: '', phone: '', branch: enquiry.branch, message: '' });
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }

  return (
    <div className="sb-site">
      <header ref={headerRef} className="sb-site-header">
        <div className="sb-header-accent" aria-hidden="true" />
        <div className="sb-container sb-header-inner">
          <a href="#home" className="sb-brand" onClick={closeMenus}>
            <img src="/Images/superbond-mark.png" alt="Superbond logo" />
            <div className="sb-brand-text">
              <strong>Superbond</strong>
              <small>Micro Services Foundation</small>
            </div>
          </a>

          <nav
            id="sb-site-nav"
            className={`sb-nav${mobileOpen ? ' is-open' : ''}`}
            aria-label="Primary website navigation"
          >
            <a href="#home" className="sb-nav-link" onClick={closeMenus}>
              Home
            </a>

            <div className="sb-nav-item">
              <button
                type="button"
                className="sb-nav-trigger"
                aria-expanded={openMenu === 'about'}
                onClick={() => setOpenMenu(openMenu === 'about' ? null : 'about')}
              >
                About Us <i className="fa fa-angle-down" aria-hidden="true" />
              </button>
              {openMenu === 'about' && (
                <div className="sb-dropdown">
                  {ABOUT_LINKS.map((item) => (
                    <a key={item.label} href={item.href} onClick={closeMenus}>
                      <i className={`fa ${item.icon}`} aria-hidden="true" />
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="sb-nav-item">
              <button
                type="button"
                className="sb-nav-trigger"
                aria-expanded={openMenu === 'services'}
                onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              >
                Services <i className="fa fa-angle-down" aria-hidden="true" />
              </button>
              {openMenu === 'services' && (
                <div className="sb-dropdown">
                  {SERVICE_LINKS.map((item) => (
                    <a key={item.label} href={item.href} onClick={closeMenus}>
                      <i className={`fa ${item.icon}`} aria-hidden="true" />
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a href="#impact" className="sb-nav-link" onClick={closeMenus}>
              Commitments
            </a>
            <a href="#gallery" className="sb-nav-link" onClick={closeMenus}>
              Gallery
            </a>
            <a href="#contact" className="sb-nav-link" onClick={closeMenus}>
              Contact Us
            </a>
          </nav>

          <div className="sb-header-actions">
            <button
              type="button"
              className="sb-menu-toggle"
              aria-controls="sb-site-nav"
              aria-expanded={mobileOpen}
              onClick={() => {
                setOpenMenu(null);
                setMobileOpen((v) => !v);
              }}
            >
              <i className={`fa ${mobileOpen ? 'fa-times' : 'fa-bars'}`} aria-hidden="true" />
              Menu
            </button>
            <Link to="/login" className="sb-btn-login">
              Login
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Banner */}
        <section
          id="home"
          className="sb-hero"
          style={{ backgroundImage: "url('/Images/website-hero.jpg')" }}
        >
          <div className="sb-container">
            <div className="sb-hero-inner">
              <span className="sb-eyebrow-pill">
                <i className="fa fa-star" aria-hidden="true" />
                {brandName}
              </span>
              <h1>Driving Financial Growth</h1>
              <span className="sb-hero-tagline">Small loans. Big beginnings.</span>
              <p>
                Supporting entrepreneurs, households, and local micro-businesses with transparent
                financing, flexible repayment plans, and reliable branch-level guidance.
              </p>
              <div className="sb-hero-ctas">
                <Link to="/login" className="sb-btn-primary">
                  <i className="fa fa-sign-in" aria-hidden="true" />
                  Portal Login
                </Link>
                <a href="#services" className="sb-btn-ghost">
                  Explore Services <i className="fa fa-arrow-down" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Overlapping 3D Trust Highlights */}
        <div className="sb-highlights-wrap">
          <div className="sb-container">
            <div className="sb-highlights-grid">
              {HIGHLIGHTS.map((item) => (
                <article key={item.title} className="sb-highlight-card">
                  <div className="sb-icon-3d">
                    <i className={`fa ${item.icon}`} aria-hidden="true" />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* About Us */}
        <section id="about" className="sb-section">
          <div className="sb-container sb-about-grid">
            <div className="sb-about-media">
              <div className="sb-about-frame">
                <img
                  src="/Images/website-about.jpg"
                  alt="Superbond advisors assisting a local small business owner"
                />
              </div>
              <div className="sb-about-badge">
                <strong>Serving Local Growth</strong>
                <span>Gorakhpur &amp; Deoria Branches</span>
              </div>
            </div>

            <div className="sb-about-copy">
              <span className="sb-sec-eyebrow">About Us</span>
              <h2>Built for Trust, Clarity &amp; Community Growth</h2>
              <p>
                {brandName} is focused on accessible microfinance designed around real everyday
                needs. From simple onboarding and clear documentation to digital EMI tracking and
                branch support, every step is built to keep borrowers informed and confident.
              </p>
              <div id="mission" className="sb-mv-grid">
                <article className="sb-mv-card">
                  <h3>
                    <i className="fa fa-bullseye" aria-hidden="true" />
                    Our Mission
                  </h3>
                  <p>
                    Deliver transparent, responsible micro-credit and attentive service that helps
                    small businesses take steady steps forward.
                  </p>
                </article>
                <article className="sb-mv-card">
                  <h3>
                    <i className="fa fa-eye" aria-hidden="true" />
                    Our Vision
                  </h3>
                  <p>
                    Strengthen inclusive financial access through modern digital servicing backed by
                    warm, accountable local relationships.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="sb-section" style={{ paddingTop: 12 }}>
          <div className="sb-container">
            <div className="sb-section-head">
              <span className="sb-sec-eyebrow">Our Services</span>
              <h2>Financial Solutions Made Clear &amp; Practical</h2>
              <p>
                Structured lending and transparent servicing designed to keep business momentum
                strong without unnecessary complexity.
              </p>
            </div>
            <div className="sb-services-grid">
              {SERVICES.map((svc) => (
                <article key={svc.title} className="sb-service-card">
                  <div className="sb-icon-3d">
                    <i className={`fa ${svc.icon}`} aria-hidden="true" />
                  </div>
                  <h3>{svc.title}</h3>
                  <p>{svc.desc}</p>
                  <a href="#contact" className="sb-service-link">
                    Enquire Now <i className="fa fa-arrow-right" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Commitments Gradient Band */}
        <section id="impact" className="sb-band">
          <div className="sb-container">
            <div className="sb-band-head">
              <h2>Why Members &amp; Teams Choose Superbond</h2>
              <p>
                Every process combines human-friendly branch care with crisp digital record
                keeping.
              </p>
            </div>
            <div className="sb-pillars-grid">
              {PILLARS.map((p) => (
                <div key={p.title} className="sb-pillar">
                  <i className={`fa ${p.icon}`} aria-hidden="true" />
                  <strong>{p.title}</strong>
                  <span>{p.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="sb-section">
          <div className="sb-container">
            <div className="sb-section-head">
              <span className="sb-sec-eyebrow">Simple Process</span>
              <h2>Three Clear Steps From Application to Repayment</h2>
            </div>
            <div className="sb-steps-grid">
              {STEPS.map((st) => (
                <article key={st.num} className="sb-step-card">
                  <div className="sb-step-num">{st.num}</div>
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="sb-section" style={{ paddingTop: 12 }}>
          <div className="sb-container">
            <div className="sb-section-head">
              <span className="sb-sec-eyebrow">Gallery</span>
              <h2>People, Planning &amp; Community Momentum</h2>
              <p>A glimpse into the collaborative spirit behind small loans and big beginnings.</p>
            </div>
            <div className="sb-gallery-grid">
              {GALLERY.map((img) => (
                <button
                  key={img.src}
                  type="button"
                  className="sb-gallery-card"
                  onClick={() => setLightbox(img)}
                >
                  <img src={img.src} alt={img.title} loading="lazy" />
                  <div className="sb-gallery-caption">
                    <strong>{img.title}</strong>
                    <span>{img.sub}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Branches */}
        <section id="contact" className="sb-section" style={{ paddingTop: 12 }}>
          <div className="sb-container">
            <div className="sb-section-head">
              <span className="sb-sec-eyebrow">Contact Us</span>
              <h2>Visit Our Branches or Reach Out</h2>
              <p>Speak with our local teams or log in to manage loans and collections online.</p>
            </div>
            <div className="sb-contact-grid">
              <div className="sb-contact-info">
                <div className="sb-card-header">
                  <i className="fa fa-building-o" aria-hidden="true" />
                  Head Office &amp; Branches
                </div>
                <div className="sb-contact-body">
                  <div className="sb-info-row">
                    <i className="fa fa-map-marker" aria-hidden="true" />
                    <div>
                      <strong>Registered / Head Office</strong>
                      <span>{officeAddress}</span>
                    </div>
                  </div>
                  <div className="sb-info-row">
                    <i className="fa fa-sitemap" aria-hidden="true" />
                    <div>
                      <strong>Active Branch Locations</strong>
                      <span>Gorakhpur Branch (Golghar Main Road) · Deoria Branch (Civil Lines, Station Road)</span>
                    </div>
                  </div>
                  <div className="sb-info-row">
                    <i className="fa fa-clock-o" aria-hidden="true" />
                    <div>
                      <strong>Working Hours</strong>
                      <span>Monday – Saturday · 10:00 AM – 6:00 PM IST</span>
                    </div>
                  </div>
                  <div className="sb-portal-note">
                    <span>Already a staff or branch user?</span>
                    <Link to="/login">
                      Go to Portal Login <i className="fa fa-arrow-right" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="sb-contact-form-card">
                <div className="sb-card-header">
                  <i className="fa fa-envelope-o" aria-hidden="true" />
                  Quick Enquiry
                </div>
                <form className="sb-contact-body" onSubmit={handleEnquirySubmit}>
                  {submittedNote && (
                    <div className="sb-form-status" role="status">
                      {submittedNote}
                    </div>
                  )}
                  <div className="sb-form-grid">
                    <div className="sb-field">
                      <label htmlFor="sb-enq-name">Full Name *</label>
                      <input
                        id="sb-enq-name"
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={enquiry.name}
                        onChange={(e) => setEnquiry((v) => ({ ...v, name: e.target.value }))}
                      />
                    </div>
                    <div className="sb-field">
                      <label htmlFor="sb-enq-phone">Mobile Number *</label>
                      <input
                        id="sb-enq-phone"
                        type="tel"
                        required
                        placeholder="10-digit mobile number"
                        value={enquiry.phone}
                        onChange={(e) => setEnquiry((v) => ({ ...v, phone: e.target.value }))}
                      />
                    </div>
                    <div className="sb-field full">
                      <label htmlFor="sb-enq-branch">Preferred Branch</label>
                      <select
                        id="sb-enq-branch"
                        value={enquiry.branch}
                        onChange={(e) => setEnquiry((v) => ({ ...v, branch: e.target.value }))}
                      >
                        <option value="Gorakhpur">Gorakhpur</option>
                        <option value="Deoria">Deoria</option>
                      </select>
                    </div>
                    <div className="sb-field full">
                      <label htmlFor="sb-enq-msg">Message</label>
                      <textarea
                        id="sb-enq-msg"
                        rows={3}
                        placeholder="How can our team assist you?"
                        value={enquiry.message}
                        onChange={(e) => setEnquiry((v) => ({ ...v, message: e.target.value }))}
                      />
                    </div>
                  </div>
                  <button type="submit" className="sb-btn-primary" style={{ alignSelf: 'flex-start' }}>
                    <i className="fa fa-paper-plane" aria-hidden="true" />
                    Send Enquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="sb-site-footer">
        <div className="sb-container sb-footer-grid">
          <div>
            <a href="#home" className="sb-footer-brand">
              <img src="/Images/superbond-mark.png" alt="Superbond logo" />
              <div>
                <strong>Superbond</strong>
                <small>Micro Services Foundation</small>
              </div>
            </a>
            <p>
              Small loans. Big beginnings. Supporting community enterprises with transparent credit
              and modern digital servicing.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul className="sb-footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#impact">Commitments</a></li>
              <li><a href="#gallery">Gallery</a></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul className="sb-footer-links">
              <li><a href="#services">Micro Business Loans</a></li>
              <li><a href="#services">Group &amp; Individual Support</a></li>
              <li><a href="#services">Flexible EMI Plans</a></li>
              <li><Link to="/login">Admin &amp; Branch Login</Link></li>
            </ul>
          </div>
          <div>
            <h4>Head Office</h4>
            <p>{officeAddress}</p>
            <p style={{ marginTop: 10 }}>Mon – Sat · 10:00 AM – 6:00 PM IST</p>
          </div>
        </div>
        <div className="sb-footer-bottom">
          <div className="sb-container sb-footer-bottom-inner">
            <div className="sb-footer-legal">
              <span>&copy; {new Date().getFullYear()} {brandName}. All rights reserved.</span>
              <span className="sb-footer-credit">Designed &amp; Developed by Aryanexplus Technologies Pvt. Ltd.</span>
            </div>
            <button
              type="button"
              className="sb-top-btn"
              aria-label="Back to top"
              onClick={scrollToTop}
            >
              <i className="fa fa-chevron-up" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>

      {lightbox && (
        <div
          className="sb-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div className="sb-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.title} />
            <div className="sb-lightbox-bar">
              <div>
                <strong style={{ display: 'block', fontFamily: 'var(--sbw-font-display)' }}>
                  {lightbox.title}
                </strong>
                <span style={{ fontSize: 13, color: '#fde4f3' }}>{lightbox.sub}</span>
              </div>
              <button
                type="button"
                className="sb-lightbox-close"
                onClick={() => setLightbox(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
