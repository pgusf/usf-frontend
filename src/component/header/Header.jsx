// src/component/header/Header.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './header.css';

const NAV_DATA = [
  {
    id: 'products',
    label: 'Products',
    hasMegaMenu: true,
    sidebarTitle: 'Foundry Castings',
    categories: [
      {
        id: 'manhole',
        name: 'Manhole Frames & Covers',
        count: 12,
        description: 'Heavy-duty cast & ductile iron municipal manhole assemblies built to AASHTO H-20/H-25 load ratings.',
        links: [
          'Standard Traffic Frames & Covers',
          'Watertight & Bolted Assemblies',
          'Heavy-Duty Airport & Port Rated',
          'Custom Municipal Lettering & Logos',
          'Grade Rings & Riser Extensions',
          'Composite & Hinged Access Covers'
        ],
        badges: ['Made in the USA', 'AASHTO M306 Certified', 'Custom Casting Available', 'CAD/BIM Files Ready'],
        featuredTitle: 'MUNICIPAL CASTINGS',
        featuredCount: '12 PRODUCT LINES',
        featuredLink: '/products/manhole-covers'
      },
      {
        id: 'drainage',
        name: 'Catch Basins & Trench Grates',
        count: 8,
        description: 'High-capacity stormwater drainage grates, curb inlets, and trench systems engineered for maximum flow.',
        links: [
          'Curb Inlet Frames & Grates',
          'Bicycle-Safe & ADA Compliant Grates',
          'Heavy-Duty Trench Drain Systems',
          'Beehive & Dome Atrium Grates',
          'Bridge Scuppers & Deck Drains'
        ],
        badges: ['High Flow Capacity', 'ADA & Bike Safe', 'Ductile & Gray Iron', 'DOT Approved'],
        featuredTitle: 'STORMWATER SYSTEMS',
        featuredCount: '8 PRODUCT LINES',
        featuredLink: '/products/drainage-grates'
      },
      {
        id: 'utility',
        name: 'Utility Vaults & Valve Boxes',
        count: 6,
        description: 'Precision-cast valve boxes, meter covers, and telecom vault access hardware for underground infrastructure.',
        links: [
          'Water & Gas Valve Boxes',
          'Meter Pit Frames & Lids',
          'Telecom & Electrical Vault Covers',
          'Cleanout & Monument Boxes',
          'Extension Stems & Locking Lids'
        ],
        badges: ['AWWA Compliant', 'Corrosion Resistant', 'Fast Stock Dispatch'],
        featuredTitle: 'UTILITY INFRASTRUCTURE',
        featuredCount: '6 PRODUCT LINES',
        featuredLink: '/products/utility-vaults'
      },
      {
        id: 'tree-grates',
        name: 'Architectural & Tree Grates',
        count: 5,
        description: 'Urban streetscape cast iron tree grates, bollards, and detectable warning plates for modern cities.',
        links: [
          'Square & Round Cast Tree Grates',
          'Expandable Tree Opening Rings',
          'Cast Iron Street Bollards',
          'ADA Detectable Warning Plates'
        ],
        badges: ['Architectural Finish', 'ADA Tactile Compliant', 'Custom Sizes'],
        featuredTitle: 'STREETSCAPE SERIES',
        featuredCount: '5 PRODUCT LINES',
        featuredLink: '/products/architectural'
      },
      {
        id: 'custom-oem',
        name: 'Custom OEM Castings',
        count: 4,
        description: 'Full-service pattern making, metallurgical engineering, and custom gray & ductile iron foundry runs.',
        links: [
          '3D Pattern Design & Tooling',
          'Gray Iron (ASTM A48) Castings',
          'Ductile Iron (ASTM A536) Castings',
          'CNC Machining & Protective Coatings'
        ],
        badges: ['ISO 9001 Quality', 'Rapid Prototyping', 'High-Volume Runs'],
        featuredTitle: 'CUSTOM FOUNDRY',
        featuredCount: '4 CAPABILITIES',
        featuredLink: '/products/custom-oem'
      }
    ]
  },
  {
    id: 'engineering',
    label: 'Engineering',
    hasMegaMenu: true,
    sidebarTitle: 'Technical Specs',
    categories: [
      {
        id: 'cad-library',
        name: 'CAD & BIM Submittal Library',
        count: 9,
        description: 'Download instant 2D DWG, 3D STEP, Revit BIM files, and engineering submittal sheets for rapid project approval.',
        links: [
          '2D AutoCAD (.DWG / .DXF) Drawings',
          '3D SolidWorks & STEP Models',
          'Autodesk Revit BIM Families',
          'PDF Submittal Spec Sheets',
          'DOT State-by-State Approved Lists'
        ],
        badges: ['Instant Download', 'Verified Dimensions', 'Engineer Support'],
        featuredTitle: 'DIGITAL LIBRARY',
        featuredCount: '500+ CAD FILES',
        featuredLink: '/engineering/cad-library'
      },
      {
        id: 'load-ratings',
        name: 'Load Ratings & Standards',
        count: 4,
        description: 'Complete metallurgical testing data, proof-load certifications, and compliance standards.',
        links: [
          'AASHTO M306 & H-20/H-25 Load Guide',
          'ASTM A48 & A536 Material Specs',
          'Buy America & AIS Compliance Docs',
          'Foundry Quality Assurance & Testing'
        ],
        badges: ['100% Buy America', 'Third-Party Tested', 'Full Traceability'],
        featuredTitle: 'COMPLIANCE & QA',
        featuredCount: '4 STANDARDS',
        featuredLink: '/engineering/standards'
      }
    ]
  },
  {
    id: 'industries',
    label: 'Industries',
    path: '/industries',
    hasMegaMenu: false
  },
  {
    id: 'resources',
    label: 'Resources',
    path: '/resources',
    hasMegaMenu: false
  },
  {
    id: 'about',
    label: 'About USF',
    path: '/about',
    hasMegaMenu: false
  }
];

const Header = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSubCatIndex, setActiveSubCatIndex] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  // Sticky shadow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mega menu on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveMenu(null);
        setSearchOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleMenuHover = (menuId, hasMegaMenu) => {
    if (hasMegaMenu) {
      if (activeMenu !== menuId) {
        setActiveMenu(menuId);
        setActiveSubCatIndex(0);
      }
    } else {
      setActiveMenu(null);
    }
  };

  const currentMenuObj = NAV_DATA.find((item) => item.id === activeMenu);
  const currentSubCat = currentMenuObj?.categories?.[activeSubCatIndex];

  return (
    <header
      ref={headerRef}
      className={`usf-header ${scrolled ? 'is-scrolled' : ''}`}
      onMouseLeave={() => setActiveMenu(null)}
    >
      {/* 1. TOP UTILITY BAR (Deep Navy #002664 + Crimson Red #BA0C2F Accent) */}
      <div className="usf-topbar">
        <div className="usf-container usf-topbar-inner">
          <div className="usf-topbar-left">
            <span className="usf-tagline-pill">JUST HIGHER STANDARDS!</span>
            <a href="tel:18005550199" className="usf-top-phone">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>1-800-555-0199</span>
            </a>
            <span className="usf-divider-dot">•</span>
            <span className="usf-top-badge">ISO 9001 & BUY AMERICA COMPLIANT</span>
          </div>

          <div className="usf-topbar-right">
            <Link to="/submittals" className="usf-top-link">Submittals</Link>
            <Link to="/dot-approvals" className="usf-top-link">DOT Approvals</Link>
            <Link to="/distributors" className="usf-top-link">Find a Distributor</Link>
            <span className="usf-top-sep">|</span>
            <Link to="/login" className="usf-top-link usf-login-link">Contractor Portal</Link>
            <Link to="/register" className="usf-top-signup">Open Account</Link>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION BAR */}
      <div className="usf-mainbar">
        <div className="usf-container usf-mainbar-inner">
          {/* Logo */}
          <Link to="/" className="usf-logo-link" onClick={() => setActiveMenu(null)}>
            <img
              src={`${process.env.PUBLIC_URL}/usf_logo.png`}
              alt="United States Foundries Inc."
              className="usf-logo-img"
            />
          </Link>

          {/* Primary Navigation */}
          <nav className="usf-nav" aria-label="Main Navigation">
            {NAV_DATA.map((item) => {
              const isOpen = activeMenu === item.id;
              return (
                <div
                  key={item.id}
                  className={`usf-nav-item ${isOpen ? 'is-active' : ''}`}
                  onMouseEnter={() => handleMenuHover(item.id, item.hasMegaMenu)}
                >
                  {item.hasMegaMenu ? (
                    <button
                      type="button"
                      className="usf-nav-btn"
                      aria-expanded={isOpen}
                      onClick={() => setActiveMenu(isOpen ? null : item.id)}
                    >
                      <span>{item.label}</span>
                      <svg
                        className={`usf-chevron ${isOpen ? 'rotate' : ''}`}
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                  ) : (
                    <Link
                      to={item.path}
                      className="usf-nav-btn"
                      onClick={() => setActiveMenu(null)}
                    >
                      <span>{item.label}</span>
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="usf-actions">
            {/* Search Toggle */}
            <button
              type="button"
              className={`usf-icon-btn ${searchOpen ? 'is-active' : ''}`}
              aria-label="Search Catalog"
              onClick={() => {
                setSearchOpen(!searchOpen);
                setActiveMenu(null);
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            {/* Saved Spec List / Quote Bag */}
            <Link to="/spec-list" className="usf-icon-btn usf-badge-btn" aria-label="Project Spec List">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
              <span className="usf-count-dot">0</span>
            </Link>

            {/* Secondary Outline CTA */}
            <Link to="/cad-downloads" className="usf-btn-outline">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>CAD Specs</span>
            </Link>

            {/* Primary Crimson Red CTA */}
            <Link to="/request-quote" className="usf-btn-primary">
              <span>Request Quote</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="usf-mobile-toggle"
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 3. EXPANDABLE INSTANT CATALOG SEARCH BAR */}
      {searchOpen && (
        <div className="usf-search-drawer">
          <div className="usf-container usf-search-inner">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#002664" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search by USF part number, manhole diameter, AASHTO load class, or DOT spec..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <button type="button" className="usf-search-submit">Search Catalog</button>
            <button type="button" className="usf-search-close" onClick={() => setSearchOpen(false)}>✕</button>
          </div>
        </div>
      )}

      {/* 4. ENTERPRISE MEGA MENU DROPDOWN */}
      {currentMenuObj && currentSubCat && (
        <div className="usf-megamenu">
          <div className="usf-container usf-mega-grid">
            {/* Left Sidebar: Deep Navy Category Selector */}
            <div className="usf-mega-sidebar">
              <div className="usf-mega-sidebar-header">
                <span className="usf-red-bar"></span>
                <h3>{currentMenuObj.sidebarTitle}</h3>
              </div>
              <ul className="usf-mega-cat-list">
                {currentMenuObj.categories.map((cat, idx) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      className={`usf-mega-cat-btn ${idx === activeSubCatIndex ? 'is-selected' : ''}`}
                      onMouseEnter={() => setActiveSubCatIndex(idx)}
                      onClick={() => setActiveSubCatIndex(idx)}
                    >
                      <span>{cat.name}</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Center Panel: Sub-items & Spec Badges */}
            <div className="usf-mega-content">
              <div className="usf-mega-content-top">
                <div>
                  <div className="usf-mega-title-row">
                    <h2>{currentSubCat.name}</h2>
                    <span className="usf-count-badge">{currentSubCat.count}</span>
                  </div>
                  <p className="usf-mega-desc">{currentSubCat.description}</p>
                </div>
                <Link
                  to={currentSubCat.featuredLink}
                  className="usf-mega-viewall"
                  onClick={() => setActiveMenu(null)}
                >
                  <span>VIEW ALL</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>

              <div className="usf-mega-links-grid">
                {currentSubCat.links.map((subLink, i) => (
                  <Link
                    key={i}
                    to={`${currentSubCat.featuredLink}?item=${encodeURIComponent(subLink.toLowerCase())}`}
                    className="usf-mega-sublink"
                    onClick={() => setActiveMenu(null)}
                  >
                    <span className="usf-red-square"></span>
                    <span>{subLink}</span>
                  </Link>
                ))}
              </div>

              <div className="usf-mega-badges">
                {currentSubCat.badges.map((badge, i) => (
                  <span key={i} className="usf-navy-pill">
                    <span className="usf-pill-dot"></span>
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Panel: Highlight Feature Card */}
            <div className="usf-mega-feature">
              <div className="usf-feature-tag">{currentSubCat.count} SERIES</div>
              <div className="usf-feature-visual">
                {/* Architectural Casting Blueprint Graphic */}
                <div className="usf-blueprint-box">
                  <svg viewBox="0 0 120 120" width="96" height="96" fill="none">
                    <circle cx="60" cy="60" r="46" stroke="#002664" strokeWidth="4" />
                    <circle cx="60" cy="60" r="36" stroke="#BA0C2F" strokeWidth="2" strokeDasharray="4 3" />
                    <circle cx="60" cy="60" r="22" stroke="#002664" strokeWidth="2.5" />
                    <line x1="14" y1="60" x2="106" y2="60" stroke="#002664" strokeWidth="1.5" />
                    <line x1="60" y1="14" x2="60" y2="106" stroke="#002664" strokeWidth="1.5" />
                  </svg>
                  <span className="usf-blueprint-caption">AASHTO H-25 RATED</span>
                </div>
              </div>
              <div className="usf-feature-footer">
                <h4>{currentSubCat.featuredTitle}</h4>
                <div className="usf-feature-stat">
                  <strong>{currentSubCat.count}</strong>
                  <span>SPECIFIED SECTIONS</span>
                </div>
                <Link
                  to={currentSubCat.featuredLink}
                  className="usf-feature-cta"
                  onClick={() => setActiveMenu(null)}
                >
                  BROWSE THIS SECTION →
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Red Action Strip inside Mega Menu */}
          <div className="usf-mega-bottombar">
            <div className="usf-container usf-mega-bottom-inner">
              <div className="usf-mega-bottom-links">
                <Link to="/request-quote" onClick={() => setActiveMenu(null)}>Request Custom Casting Quote</Link>
                <Link to="/cad-downloads" onClick={() => setActiveMenu(null)}>Download Full Product Catalog (PDF)</Link>
                <Link to="/dot-approvals" onClick={() => setActiveMenu(null)}>Check State DOT Approvals</Link>
              </div>
              <a href="tel:18005550199" className="usf-mega-desk-call">
                Engineering Desk • 1-800-555-0199
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 5. MOBILE NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div className="usf-mobile-drawer">
          <div className="usf-mobile-links">
            {NAV_DATA.map((item) => (
              <div key={item.id} className="usf-mobile-group">
                <Link
                  to={item.path || `/products`}
                  className="usf-mobile-main-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
                {item.categories && (
                  <div className="usf-mobile-sublist">
                    {item.categories.map((cat) => (
                      <Link
                        key={cat.id}
                        to={cat.featuredLink}
                        className="usf-mobile-sub-link"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        • {cat.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="usf-mobile-ctas">
            <Link to="/cad-downloads" className="usf-btn-outline full" onClick={() => setMobileMenuOpen(false)}>
              Download CAD Specs
            </Link>
            <Link to="/request-quote" className="usf-btn-primary full" onClick={() => setMobileMenuOpen(false)}>
              Request Quote →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;