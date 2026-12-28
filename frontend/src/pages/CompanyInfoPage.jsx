import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { COMPANY_FOOTER_LINKS, FAQ_ITEMS, POLICY_PAGES } from '../data/companyPages';
import './WebsitePage.css';

export function SiteFooter({ brandName, officeAddress, onTop }) {
  return (
    <footer className="sb-site-footer">
      <div className="sb-container sb-footer-grid">
        <div>
          <Link to="/" className="sb-footer-brand">
            <img src="/Images/superbond-mark.png" alt="Superbond logo" />
            <div>
              <strong>Superbond</strong>
              <small>Micro Services Foundation</small>
            </div>
          </Link>
          <p>
            Small loans. Big beginnings. Supporting community enterprises with transparent credit
            and modern digital servicing.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul className="sb-footer-links">
            <li><Link to="/#home">Home</Link></li>
            <li><Link to="/#about">About Us</Link></li>
            <li><Link to="/#impact">Commitments</Link></li>
            <li><Link to="/#gallery">Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h4>Services</h4>
          <ul className="sb-footer-links">
            <li><Link to="/#services">Micro Business Loans</Link></li>
            <li><Link to="/#services">Group &amp; Individual Support</Link></li>
            <li><Link to="/#services">Flexible EMI Plans</Link></li>
            <li><Link to="/login">Admin &amp; Branch Login</Link></li>
          </ul>
        </div>

        <div>
          <h4>Company</h4>
          <ul className="sb-footer-links sb-footer-chevron-list">
            {COMPANY_FOOTER_LINKS.map((item) => (
              <li key={item.label}>
                <Link to={item.to}>
                  <i className="fa fa-angle-right" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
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
            onClick={onTop}
          >
            <i className="fa fa-chevron-up" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default function CompanyInfoPage({ pageKey = 'faq' }) {
  const { company } = useAuth();
  const [openFaq, setOpenFaq] = useState(0);
  const page = POLICY_PAGES[pageKey] || POLICY_PAGES.faq;
  const brandName = company?.name || 'Superbond Micro Services Foundation';
  const officeAddress =
    company?.address || '2nd Floor, Golghar Commercial Complex, Station Road, Gorakhpur, UP 273001';

  useEffect(() => {
    document.title = `${page.title} | ${brandName}`;
    document.body.className = '';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [page.title, brandName, pageKey]);

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }

  return (
    <div className="sb-site">
      <header className="sb-site-header">
        <div className="sb-header-accent" aria-hidden="true" />
        <div className="sb-container sb-header-inner">
          <Link to="/" className="sb-brand">
            <img src="/Images/superbond-mark.png" alt="Superbond logo" />
            <div className="sb-brand-text">
              <strong>Superbond</strong>
              <small>Micro Services Foundation</small>
            </div>
          </Link>

          <div className="sb-header-actions">
            <Link to="/" className="sb-policy-back">
              <i className="fa fa-arrow-left" aria-hidden="true" />
              <span className="sb-back-text">Back to </span>Home
            </Link>
            <Link to="/login" className="sb-btn-login">
              Login
            </Link>
          </div>
        </div>
      </header>

      <section className="sb-policy-hero">
        <div className="sb-container">
          <span className="sb-eyebrow-pill">
            <i className="fa fa-file-text-o" aria-hidden="true" />
            {page.eyebrow}
          </span>
          <h1>{page.title}</h1>
          <p>{page.subtitle}</p>
          <span className="sb-policy-updated">Last Updated: {page.updated}</span>
        </div>
      </section>

      <main className="sb-section sb-policy-main">
        <div className="sb-container sb-policy-layout">
          <aside className="sb-policy-sidebar" aria-label="Company information links">
            <div className="sb-card-header">
              <i className="fa fa-list" aria-hidden="true" />
              Company
            </div>
            <nav className="sb-policy-nav">
              {COMPANY_FOOTER_LINKS.map((item) => {
                const isActive = item.to === `/${page.slug}`;
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className={isActive ? 'is-active' : undefined}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <i className="fa fa-angle-right" aria-hidden="true" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>

          <article className="sb-policy-card">
            {page.isFaq ? (
              <div className="sb-faq-list">
                {FAQ_ITEMS.map((item, idx) => {
                  const expanded = openFaq === idx;
                  return (
                    <section key={item.q} className={`sb-faq-item${expanded ? ' is-open' : ''}`}>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setOpenFaq(expanded ? -1 : idx)}
                      >
                        <span>{item.q}</span>
                        <i className={`fa ${expanded ? 'fa-minus' : 'fa-plus'}`} aria-hidden="true" />
                      </button>
                      {expanded && <div className="sb-faq-answer">{item.a}</div>}
                    </section>
                  );
                })}
              </div>
            ) : (
              <div className="sb-policy-content">
                {page.sections.map((sec) => (
                  <section key={sec.heading}>
                    <h2>{sec.heading}</h2>
                    <p>{sec.body}</p>
                  </section>
                ))}
                <div className="sb-policy-note">
                  <i className="fa fa-map-marker" aria-hidden="true" />
                  <div>
                    <strong>{brandName}</strong>
                    <span>{officeAddress} · Mon – Sat, 10:00 AM – 6:00 PM IST</span>
                  </div>
                </div>
              </div>
            )}
          </article>
        </div>
      </main>

      <SiteFooter brandName={brandName} officeAddress={officeAddress} onTop={scrollToTop} />
    </div>
  );
}
