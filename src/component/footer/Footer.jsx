// src/components/footer/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './footer.css';

const MEGA_MENU_COLUMNS = [
  {
    title: 'PLATFORM',
    links: [
      { label: 'PRECAST EXCHANGE ↗', url: '/product-list' },
      { label: 'PRECAST DRAWINGS', url: '/product-list' },
      { label: 'CRM & SALES', url: '/product-list' },
      { label: 'TENDER & BID', url: '/product-list' },
      { label: 'ESTIMATING & TAKEOFF', url: '/product-list' },
      { label: 'QUOTING & CONTRACTS', url: '/product-list' },
      { label: 'BIM & MODELLING', url: '/product-list' },
      { label: 'CAD/CAM EXPORT', url: '/product-list' }
    ]
  },
  {
    title: 'OPERATIONS',
    links: [
      { label: 'PRODUCTION PLANNING', url: '/product-list' },
      { label: 'SHOP FLOOR & MES', url: '/product-list' },
      { label: 'QUALITY & QC', url: '/product-list' },
      { label: 'INVENTORY & MRP', url: '/product-list' },
      { label: 'YARD MANAGEMENT', url: '/product-list' },
      { label: 'LOGISTICS & DISPATCH', url: '/product-list' },
      { label: 'ERECTION & FIELD', url: '/product-list' },
      { label: 'MAINTENANCE', url: '/product-list' }
    ]
  },
  {
    title: 'SOLUTIONS',
    links: [
      { label: 'AI PLATFORM', url: '/product-list' },
      { label: 'ANALYTICS & KPIS', url: '/product-list' },
      { label: 'ELEMENT PASSPORT', url: '/product-list' },
      { label: 'COMPLIANCE ENGINE', url: '/product-list' },
      { label: 'SUSTAINABILITY & EPD', url: '/product-list' },
      { label: 'MOBILE & OFFLINE', url: '/product-list' },
      { label: 'BED NESTING', url: '/product-list' },
      { label: 'INTEGRATIONS', url: '/product-list' }
    ]
  },
  {
    title: 'INDUSTRIES',
    links: [
      { label: 'STRUCTURAL PRECAST', url: '/product-list?category=structural' },
      { label: 'INFRASTRUCTURE & DOT', url: '/product-list?category=drainage' },
      { label: 'UNDERGROUND & DRAINAGE', url: '/product-list?category=drainage' },
      { label: 'ARCHITECTURAL PRECAST', url: '/product-list?category=precast' },
      { label: 'MODULAR & VOLUMETRIC', url: '/product-list?category=vaults' },
      { label: 'UTILITY & ENERGY', url: '/product-list?category=vaults' },
      { label: 'RAIL & TRANSIT', url: '/product-list?category=structural' },
      { label: 'WATER & WASTEWATER', url: '/product-list?category=drainage' }
    ]
  },
  {
    title: 'RESOURCES',
    links: [
      { label: 'PRECAST EXCHANGE HUB ↗', url: '/product-list' },
      { label: 'TECHNICAL LIBRARY', url: '/product-list' },
      { label: 'STANDARDS INDEX', url: '/product-list' },
      { label: 'PRODUCT LIBRARY', url: '/product-list' },
      { label: 'BENCHMARKS', url: '/product-list' },
      { label: 'CASE STUDIES', url: '/product-list' },
      { label: 'ROI CALCULATOR', url: '/product-list' },
      { label: 'ACADEMY', url: '/product-list' }
    ]
  },
  {
    title: 'SERVICES',
    links: [
      { label: 'SHOP DRAWINGS & DETAILING', url: '/product-list' },
      { label: '50-STATE PE STAMPING', url: '/product-list' },
      { label: 'IMPLEMENTATION', url: '/product-list' },
      { label: 'DATA MIGRATION', url: '/product-list' },
      { label: 'MACHINE INTEGRATION', url: '/product-list' },
      { label: 'CUSTOM DEVELOPMENT', url: '/product-list' },
      { label: 'TRAINING & ENABLEMENT', url: '/product-list' },
      { label: 'PLANT AUDIT', url: '/product-list' }
    ]
  },
  {
    title: 'COMPANY',
    links: [
      { label: 'ABOUT USF & PEG', url: '/product-list' },
      { label: 'NEWS & INSIGHTS', url: '/product-list' },
      { label: 'CAREERS', url: '/product-list' },
      { label: 'PARTNERS', url: '/product-list' },
      { label: 'PRESS KIT', url: '/product-list' },
      { label: 'EVENTS', url: '/product-list' },
      { label: 'CONTACT', url: '/product-list' },
      { label: 'BOOK A DEMO', url: '/product-list' }
    ]
  }
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="usf-mega-footer" aria-label="Site Footer">
      {/* Original Background Image fitted cleanly across the footer */}
      <img
        src={`${process.env.PUBLIC_URL}/molds/ftr-i1.jpg`}
        alt=""
        aria-hidden="true"
        className="usf-footer-bg-img"
      />
      <div className="usf-footer-bg-scrim" aria-hidden="true" />

      <div className="usf-footer-inner container-fluid px-3 px-md-4 px-lg-5">

        {/* 1. ORDERED MENU COLUMNS (PLATFORM, OPERATIONS, SOLUTIONS, INDUSTRIES, RESOURCES, SERVICES, COMPANY) */}
        <section className="usf-ft-sitemap-section">
          <div className="usf-ft-sitemap-grid">
            {MEGA_MENU_COLUMNS.map((col) => (
              <div key={col.title} className="usf-ft-menu-col">
                <div className="usf-ft-col-heading">
                  <span className="usf-ft-bullet">■</span>
                  <span className="usf-ft-heading-title">{col.title}</span>
                </div>
                <ul className="usf-ft-menu-list">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.url} className="usf-ft-menu-link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="usf-ft-divider" />

        {/* 2. LOGO, ADDRESS & MOBILE NUMBER */}
        <section className="usf-ft-brand-section">
          <div className="usf-ft-brand-grid">

            {/* Logo */}
            <div className="usf-ft-brand-logos-col">
              <Link to="/" className="usf-ft-white-card usf-main-card" title="United States Foundries">
                <img
                  src={`${process.env.PUBLIC_URL}/usf_logo.png`}
                  alt="United States Foundries"
                  className="usf-ft-brand-img"
                />
              </Link>
            </div>

            {/* Mobile Number & Address */}
            <div className="usf-ft-contact-col">
              <div className="usf-ft-contact-item">
                <div className="usf-ft-contact-icon">📞</div>
                <div className="usf-ft-contact-info">
                  <span className="usf-ft-contact-label">PHONE / MOBILE (USA)</span>
                  <a href="tel:+16314521111" className="usf-ft-contact-val">
                    +1 (631) 452-1111
                  </a>
                </div>
              </div>

              <div className="usf-ft-contact-item">
                <div className="usf-ft-contact-icon">📍</div>
                <div className="usf-ft-contact-info">
                  <span className="usf-ft-contact-label">USA HEAD OFFICE ADDRESS</span>
                  <span className="usf-ft-contact-val">
                    105 Maxess Road, Melville, NY 11747
                  </span>
                </div>
              </div>
            </div>

          </div>
        </section>

        <div className="usf-ft-divider" />

        {/* 3. COMPACT BOTTOM COPYRIGHT BAR */}
        <div className="usf-ft-bottom-bar">
          <div className="usf-ft-bottom-inner">
            <p className="usf-ft-legal-headline">
              &copy; {new Date().getFullYear()} UNITED STATES FOUNDRIES (USF) &bull; ALL RIGHTS RESERVED
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="usf-ft-top-arrow-btn"
              aria-label="Back to Top"
              title="Back to Top"
            >
              ↑
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
