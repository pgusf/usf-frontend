// src/component/footer/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './footer.css';

const START_CARDS = [
  {
    num: '01',
    tag: 'PROCUREMENT',
    title: 'Source a Product',
    desc: 'Post an RFQ and reach verified casting plants and steel mold fabricators that deliver directly to your job site.',
    cta: 'Post an RFQ',
    link: '/product-list'
  },
  {
    num: '02',
    tag: 'EQUIPMENT & SURPLUS',
    title: 'Sell Your Inventory',
    desc: 'List custom molds, surplus inventory, used precast formwork, and casting tooling. Zero listing fees for verified plants.',
    cta: 'List Your Equipment',
    link: '/product-list'
  },
  {
    num: '03',
    tag: 'CERTIFIED PE DESK',
    title: 'Talk to an Engineer',
    desc: 'Send project CAD drawings or DOT submittal requirements and receive a comprehensive PE-stamped review within 24 hours.',
    cta: 'Request a Quote',
    link: '/product-list'
  },
  {
    num: '04',
    tag: 'EXCHANGE NETWORK',
    title: 'Join the Network',
    desc: 'Connect with hundreds of precasters, access 3D BIM models, and download state DOT approved standard details.',
    cta: 'Explore Catalog',
    link: '/product-list'
  }
];

const MEGA_MENU_COLUMNS = [
  {
    title: 'MARKETPLACE',
    links: [
      { label: 'Browse All Formwork', url: '/product-list' },
      { label: 'Utility Vaults & Liners', url: '/product-list?category=vaults' },
      { label: 'Stormwater & Trench Inlets', url: '/product-list?category=drainage' },
      { label: 'Municipal Castings & Covers', url: '/product-list?category=municipal' },
      { label: 'Box Culvert Modular Cores', url: '/product-list?category=precast' },
      { label: 'Linear Channel Forms', url: '/product-list?category=channels' },
      { label: 'Custom OEM Tooling', url: '/product-list?category=custom' },
      { label: 'Ready-to-Ship Inventory', url: '/product-list' }
    ]
  },
  {
    title: 'AUCTIONS & EXCHANGE',
    links: [
      { label: 'Live Plant Auctions', url: '/product-list' },
      { label: 'Timed Equipment Bids', url: '/product-list' },
      { label: 'Sealed Bid Submittals', url: '/product-list' },
      { label: 'Auction Clearinghouse', url: '/product-list' },
      { label: 'Equipment Trade & Barter', url: '/product-list' },
      { label: 'Formwork Lease & Rent', url: '/product-list' },
      { label: 'Surplus Tooling Pool', url: '/product-list' },
      { label: 'Charity Plant Donations', url: '/product-list' }
    ]
  },
  {
    title: 'SERVICES',
    links: [
      { label: 'System Design & 3D CAD', url: '/product-list' },
      { label: 'Plant Production Support', url: '/product-list' },
      { label: 'Custom Pour Tooling', url: '/product-list?category=custom' },
      { label: 'Foundry Pattern Detailing', url: '/product-list' },
      { label: 'Inspection & Appraisal', url: '/product-list' },
      { label: 'Mold Restoration & Repair', url: '/product-list' },
      { label: 'Installation & Erection', url: '/product-list' },
      { label: 'Heavy Logistics & Freight', url: '/product-list' }
    ]
  },
  {
    title: 'ENGINEERING',
    links: [
      { label: '50-State PE Stamping', url: '/product-list' },
      { label: 'AASHTO Structural Calcs', url: '/product-list' },
      { label: 'Finite Element Analysis (FEA)', url: '/product-list' },
      { label: 'Rebar & Lift Anchor Calcs', url: '/product-list' },
      { label: 'Parametric CAD Tools', url: '/product-list' },
      { label: 'Pricing Estimator Engine', url: '/product-list' },
      { label: 'Precast Engineer Portal', url: '/product-list' },
      { label: 'Standard DWG Library', url: '/product-list' }
    ]
  },
  {
    title: 'NETWORK',
    links: [
      { label: 'Verified Precast Plants', url: '/product-list' },
      { label: 'DOT Vendor Directory', url: '/product-list' },
      { label: 'Plant Equipment Buyers', url: '/product-list' },
      { label: 'Available Pour Capacity', url: '/product-list' },
      { label: 'Plants for Acquisition', url: '/product-list' },
      { label: 'DOT Projects & Tenders', url: '/product-list' },
      { label: 'Infrastructure Studies', url: '/product-list' },
      { label: 'Precaster Community Forum', url: '/product-list' }
    ]
  },
  {
    title: 'KNOWLEDGE',
    links: [
      { label: 'Precastpedia Handbook', url: '/product-list' },
      { label: 'Technical Spec Library', url: '/product-list' },
      { label: 'AASHTO M306 Index', url: '/product-list' },
      { label: 'ASTM C478 Standards', url: '/product-list' },
      { label: 'State DOT Approvals', url: '/product-list' },
      { label: 'Buy America Act Guide', url: '/product-list' },
      { label: 'Safety & Toolbox Talks', url: '/product-list' },
      { label: 'Mix & Curing Calculators', url: '/product-list' }
    ]
  },
  {
    title: 'MEDIA & EVENTS',
    links: [
      { label: 'Precast Technology TV', url: '/product-list' },
      { label: 'Formwork Video Reels', url: '/product-list' },
      { label: 'Live Pour Streaming', url: '/product-list' },
      { label: 'Virtual Foundry Tours', url: '/product-list' },
      { label: 'Steel Mold Walkthroughs', url: '/product-list' },
      { label: 'Digital Magazine', url: '/product-list' },
      { label: 'Industry Events Calendar', url: '/product-list' },
      { label: 'Annual Precast Summit', url: '/product-list' }
    ]
  },
  {
    title: 'COMPANY',
    links: [
      { label: 'About USF & PEG', url: '/product-list' },
      { label: 'Our Engineering Pledge', url: '/product-list' },
      { label: 'Quality & Testing Lab', url: '/product-list' },
      { label: 'Executive Team', url: '/product-list' },
      { label: 'Global Foundry Network', url: '/product-list' },
      { label: 'Plant Partner Pricing', url: '/product-list' },
      { label: 'Careers in Precast', url: '/product-list' },
      { label: 'Contact Engineering Desk', url: '/product-list' }
    ]
  }
];

const GROUP_ENTITIES = [
  { name: 'UNITED STATES FOUNDRIES', tag: 'USF' },
  { name: 'PRECAST ENGINEERING GROUP', tag: 'PEG' },
  { name: 'PRECAST DRAWINGS', tag: 'PD' },
  { name: 'PRECAST MEDIA', tag: 'PM' },
  { name: 'PRECAST INDUSTRIES', tag: 'PI' }
];

const STANDARDS_LIST = [
  'PCAV', 'PCMA', 'PPA', 'NEPCA', 'NJPCA', 'PCANY', 'NPCA',
  'PCI', 'ACI 318', 'ASTM C478', 'AASHTO M306', 'AASHTO HS-25',
  'CSA A23.4', 'ISO 9001:2015', 'SOC 2 TYPE II'
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="usf-mega-footer" aria-label="Site Footer">
      <div className="container-fluid px-3 px-md-4 px-lg-5">

        {/* 1. WHERE TO START (4 CARDS) */}
        <section className="ft-start-section">
          <div className="ft-section-kicker">
            <span className="ft-pulse-dot" />
            <span>00 &nbsp; WHERE TO START</span>
          </div>

          <div className="ft-start-grid">
            {START_CARDS.map((card) => (
              <Link key={card.num} to={card.link} className="ft-start-card">
                <div className="ft-start-top-bar">
                  <span className="ft-start-num">{card.num}</span>
                  <span className="ft-start-tag">{card.tag}</span>
                </div>
                <h3 className="ft-start-title">{card.title}</h3>
                <p className="ft-start-desc">{card.desc}</p>
                <div className="ft-start-cta">
                  <span>{card.cta}</span>
                  <span className="ft-start-arrow">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 2. MEGA MULTI-COLUMN MENU */}
        <section className="ft-menu-section">
          <div className="ft-menu-grid">
            {MEGA_MENU_COLUMNS.map((col) => (
              <div key={col.title} className="ft-menu-col">
                <div className="ft-menu-col-header">{col.title}</div>
                <ul className="ft-menu-list">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.url} className="ft-menu-link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 3. BIG LOGO, BRAND MISSION & CONTACT */}
        <section className="ft-brand-section">
          <div className="ft-brand-grid">
            
            {/* Big Logo Presentation */}
            <div className="ft-logo-box">
              <div className="ft-logo-header">
                {/* White High-Contrast Logo Badge */}
                <div className="ft-logo-badge">
                  <img
                    src={`${process.env.PUBLIC_URL}/usf_logo.png`}
                    alt="United States Foundries & Precast Engineering Group"
                    className="ft-logo-img"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </div>

              <h4 className="ft-brand-tagline">Everything Precast. One Engineering Standard.</h4>
              <p className="ft-brand-mission">
                An integrated platform and complete foundry ecosystem for precasters, municipal agencies,
                and DOT contractors — engineered by precast specialists for high-cycle repeat performance.
              </p>

              <div className="ft-ecosystem-pills">
                <span className="ft-eco-pill">BUY</span>
                <span className="ft-eco-pill">SELL</span>
                <span className="ft-eco-pill">SOURCE</span>
                <span className="ft-eco-pill">ENGINEER</span>
                <span className="ft-eco-pill">FABRICATE</span>
                <span className="ft-eco-pill">CERTIFY</span>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="ft-contact-box">
              <div className="ft-contact-title">CENTRAL ENGINEERING DESK</div>
              
              <div className="ft-contact-row">
                <span className="ft-contact-label">EMAIL INQUIRIES</span>
                <a href="mailto:engineering@precastengineering.org" className="ft-contact-val">
                  engineering@precastengineering.org
                </a>
              </div>

              <div className="ft-contact-row">
                <span className="ft-contact-label">DIRECT PHONE (USA &amp; CANADA)</span>
                <a href="tel:+16314521111" className="ft-contact-val">
                  +1 (631) 452-1111 &nbsp;/&nbsp; +1 (800) 258-8731
                </a>
              </div>

              <div className="ft-contact-row">
                <span className="ft-contact-label">USA HEAD OFFICE &amp; DESIGN LAB</span>
                <span className="ft-contact-val">
                  105 Maxess Road, Melville, NY 11747 USA
                </span>
              </div>
            </div>

            {/* Social Links & Coverage */}
            <div className="ft-social-box">
              <div className="ft-social-title">CONNECT WITH PRECAST DESK</div>
              
              <div className="ft-social-links">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ft-social-btn"
                  title="LinkedIn"
                >
                  in
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ft-social-btn"
                  title="YouTube PX-TV"
                >
                  YT
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ft-social-btn"
                  title="X (Twitter)"
                >
                  X
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ft-social-btn"
                  title="GitHub BIM Tools"
                >
                  GH
                </a>
              </div>

              <div className="ft-coverage-badge">
                <span className="ft-coverage-label">REGIONAL COVERAGE:</span>
                <span>United States &amp; Canada • USD ($) / CAD</span>
              </div>
            </div>

          </div>
        </section>

        {/* 4. WHERE WE OPERATE (UNITED STATES & CANADA) */}
        <section className="ft-operate-section">
          <div className="ft-operate-header">
            <h4 className="ft-operate-title">
              <span className="ft-pulse-dot" />
              WHERE WE OPERATE — UNITED STATES &amp; CANADA
            </h4>
            <span className="ft-operate-tag">NORTH AMERICA EXCLUSIVE COVERAGE</span>
          </div>

          <p className="ft-operate-sub">
            Precast Engineering Group (PEG) and United States Foundries provide certified engineering,
            PE calculations, and production shop drawings exclusively across the <strong>United States and Canada</strong>.
            All systems conform directly to individual State DOT mandates, ACI/PCI/ASTM/AASHTO specifications,
            and provincial Canadian CSA/CPCQA requirements.
          </p>

          <div className="ft-operate-grid">
            {/* United States Card */}
            <div className="ft-operate-card">
              <div className="ft-operate-card-top">
                <div className="ft-operate-country">
                  <span>🇺🇸</span>
                  <span>UNITED STATES</span>
                </div>
                <span className="ft-operate-card-badge">50-State PE Licensure</span>
              </div>

              <div className="ft-operate-highlight">
                All 50 States (PE Stamped &amp; DOT Compliant)
              </div>
              <p className="ft-operate-text">
                Full PE stamping, calculation books, and state DOT compliant standard designs across all 50 states.
              </p>

              <div className="ft-operate-meta">
                <div><strong>STANDARDS:</strong> ACI 318, PCI MNL-116/117, NPCA, ASTM C913/C890, AASHTO H-20 &amp; HL-93.</div>
                <div><strong>REGIONS:</strong> Northeast, Mid-Atlantic, Southeast, Midwest, Gulf Coast, Southwest, Pacific Northwest &amp; West Coast.</div>
              </div>
            </div>

            {/* Canada Card */}
            <div className="ft-operate-card">
              <div className="ft-operate-card-top">
                <div className="ft-operate-country">
                  <span>🇨🇦</span>
                  <span>CANADA</span>
                </div>
                <span className="ft-operate-card-badge">CSA / CPCQA Certified</span>
              </div>

              <div className="ft-operate-highlight">
                All Provinces &amp; Territories
              </div>
              <p className="ft-operate-text">
                Dual imperial and metric engineering compliance with provincial transportation requirements across Canada.
              </p>

              <div className="ft-operate-meta">
                <div><strong>STANDARDS:</strong> CSA A23.4 (Precast Concrete), CPCQA Plant Certification, CSA S6 (Canadian Highway Bridge Design Code).</div>
                <div><strong>REGIONS:</strong> Ontario, Quebec, British Columbia, Alberta, Prairies &amp; Atlantic Provinces.</div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. GROUP DEDICATED TO PRECAST */}
        <section className="ft-group-section">
          <div className="ft-group-title">
            OUR GROUP DEDICATED TO PRECAST (CLICK PORTAL TO ACCESS DOMAIN):
          </div>

          <div className="ft-group-row">
            {GROUP_ENTITIES.map((ent) => (
              <Link key={ent.name} to="/product-list" className="ft-group-pill">
                <span className="ft-group-logo-sq" />
                <span>{ent.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. UTILITY LINKS & STANDARDS BADGES */}
        <section className="ft-utility-section">
          <div className="ft-quick-links-row">
            <Link to="/product-list" className="ft-quick-link">Help Centre</Link>
            <Link to="/product-list" className="ft-quick-link">Implementation</Link>
            <Link to="/product-list" className="ft-quick-link">Documentation</Link>
            <Link to="/product-list" className="ft-quick-link">API Reference</Link>
            <Link to="/product-list" className="ft-quick-link">System Status</Link>
            <Link to="/product-list" className="ft-quick-link">Security Desk</Link>
            <Link to="/product-list" className="ft-quick-link">Talk to Support</Link>
          </div>

          <div className="ft-standards-row">
            <span className="ft-standards-label">BUILT TO STANDARDS:</span>
            {STANDARDS_LIST.map((std) => (
              <span key={std} className="ft-standard-tag">
                {std}
              </span>
            ))}
          </div>
        </section>

        {/* 7. BOTTOM LEGAL & COPYRIGHT */}
        <div className="ft-bottom-bar">
          <div className="ft-bottom-layout">
            <p className="ft-copyright-text">
              &copy; {new Date().getFullYear()} PRECAST ENGINEERING GROUP (PEG) &amp; UNITED STATES FOUNDRIES (USF). ALL RIGHTS RESERVED.
              <br />
              The operating standard for the precast concrete industry across the United States and Canada &mdash; structural engineering, PE stamping, shop drawings, detailing, and quality compliance.
            </p>

            <div className="ft-legal-links">
              <Link to="/product-list" className="ft-legal-link">Privacy Policy</Link>
              <Link to="/product-list" className="ft-legal-link">Terms of Service</Link>
              <Link to="/product-list" className="ft-legal-link">Cookie Policy</Link>
              <Link to="/product-list" className="ft-legal-link">Accessibility</Link>
              <Link to="/product-list" className="ft-legal-link">Sub-Processors</Link>
              <Link to="/product-list" className="ft-legal-link">Sitemap</Link>
            </div>
          </div>
        </div>

      </div>

      {/* FLOATING ACTION STRIP (RIGHT EDGE) */}
      <aside className="ft-floating-strip" aria-label="Quick Actions">
        <a href="tel:+16314521111" className="ft-float-btn red-bg" aria-label="Call Engineering Desk">
          <span>📞</span>
          <span className="ft-float-tooltip">Call Engineering (+1 631 452 1111)</span>
        </a>
        <a href="mailto:engineering@precastengineering.org" className="ft-float-btn" aria-label="Email RFQ Desk">
          <span>✉️</span>
          <span className="ft-float-tooltip">Send Drawings / RFQ</span>
        </a>
        <Link to="/product-list" className="ft-float-btn" aria-label="View Formwork Products">
          <span>⚙️</span>
          <span className="ft-float-tooltip">Browse Product Catalog</span>
        </Link>
        <button type="button" className="ft-float-btn" onClick={scrollToTop} aria-label="Back to Top">
          <span>↑</span>
          <span className="ft-float-tooltip">Back to Top</span>
        </button>
      </aside>
    </footer>
  );
};

export default Footer;
