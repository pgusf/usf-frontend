// src/sections/Section4.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './sections.css';

const EXPLORE_CARDS = [
  {
    id: 'vaults',
    title: 'Box & Vault Formwork',
    category: 'PRECAST INFRASTRUCTURE',
    badge: 'AASHTO HS-25',
    spec: 'ASTM A536 DUCTILE',
    cycles: '500+ Pour Cycles',
    desc: 'Heavy-gauge steel formwork for utility vaults, junction chambers, and municipal precast structures.',
    img: '/molds/c3.png',
    link: '/products/manhole-covers'
  },
  {
    id: 'trench',
    title: 'Linear Trench & Channel Molds',
    category: 'STORMWATER SYSTEMS',
    badge: 'HIGH-FLOW DESIGN',
    spec: 'DOT APPROVED',
    cycles: 'Rapid Strip Mechanism',
    desc: 'Precision modular channels with integrated grate seats and smooth release side-walls.',
    img: '/molds/t3.png',
    link: '/products/drainage-grates'
  },
  {
    id: 'cores',
    title: 'Collapsible Core Assemblies',
    category: 'TOOLING & FORMWORK',
    badge: 'PATENTED RELEASE',
    spec: 'ZERO-TOLERANCE FIT',
    cycles: 'Quick In-Place Strip',
    desc: 'Multi-panel collapsible core systems designed to eliminate crane binding and cut demolding time by 40%.',
    img: '/molds/c10.png',
    link: '/products/utility-vaults'
  },
  {
    id: 'custom',
    title: 'Custom OEM Tooling & Patterns',
    category: 'CUSTOM FOUNDRY',
    badge: 'CAD / BIM / STEP',
    spec: 'PE-STAMPED DRAWINGS',
    cycles: 'Turnkey Production',
    desc: 'From 3D solid model to CNC-machined steel pattern and finished foundry castings to exact site requirements.',
    img: '/molds/t5.png',
    link: '/products/custom-oem'
  }
];

const Section4 = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`usf-section usf-sec4 ${isVisible ? 'is-visible' : ''}`}
      aria-label="Engineering Services and More to Explore"
    >
      {/* TOP FULL-WIDTH ENGINEERING SERVICES BANNER */}
      <div className="usf-sec4-banner py-4 py-lg-5">
        <div className="container-fluid px-3 px-md-4 px-lg-5 position-relative">
          <div className="row align-items-center g-4 g-lg-5">
            {/* Left Content */}
            <div className="col-lg-7 usf-reveal usf-delay-1">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="usf-kicker text-white bg-transparent border border-white-50 px-3 py-2">
                  <span className="usf-pulse-dot" />
                  DIRECT FACTORY ENGINEERING • 50-STATE COMPLIANCE
                </span>
              </div>

              <h2 className="usf-sec4-banner-title mb-3">
                Custom Project Ahead? <br />
                <span className="text-white opacity-75">
                  Let’s Build It to Higher Standards.
                </span>
              </h2>

              <p className="usf-sec4-banner-sub mb-3">
                From proprietary mold geometry to DOT-approved municipal castings,
                our in-house engineering team delivers PE-stamped calculations, 3D BIM submittals,
                and floor-ready formwork.
              </p>

              {/* Feature Chips Strip */}
              <div className="d-flex flex-wrap gap-2 mb-4">
                <span className="usf-chip-solid">✓ AASHTO H-20 &amp; HS-25</span>
                <span className="usf-chip-solid">✓ 3D CAD &amp; BIM Deliverables</span>
                <span className="usf-chip-solid">✓ Fast-Track Submittal Service</span>
                <span className="usf-chip-solid">✓ Zero-Rework Guarantee</span>
              </div>

              <div className="d-flex flex-wrap align-items-center gap-3">
                <Link to="/request-quote" className="usf-sec4-cta-btn">
                  <span>SCHEDULE AN ENGINEERING CONSULTATION</span>
                  <span className="usf-arrow-move">→</span>
                </Link>
                <Link
                  to="/products"
                  className="btn btn-outline-light px-4 py-2 fw-bold text-uppercase"
                  style={{ fontSize: '12.5px', letterSpacing: '0.05em' }}
                >
                  VIEW CAPABILITIES
                </Link>
              </div>
            </div>

            {/* Right Large Full-Fit Mold Visual Showcase */}
            <div className="col-lg-5 usf-reveal usf-delay-2">
              <div className="usf-sec4-showcase-box">
                <img
                  src="/molds/c5.png"
                  alt="USF Heavy-Duty Engineered Mold"
                  className="usf-sec4-showcase-img"
                />
                <div className="usf-sec4-showcase-tag">
                  <span className="usf-sec4-led" />
                  HEAVY TRAFFIC DIE • STAGE C5
                </div>
                <div className="usf-sec4-showcase-footer">
                  <div className="fw-bold small text-white">Reinforced Steel Casting Jacket</div>
                  <div className="text-white-50" style={{ fontSize: '11.5px' }}>
                    Precision alignment locks • Clean stripping release
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM PART: MORE TO EXPLORE (4-COLUMN FULL-WIDTH GRID) */}
      <div className="usf-sec4-explore py-5">
        <div className="container-fluid px-3 px-md-4 px-lg-5">
          <div className="d-flex flex-wrap align-items-end justify-content-between mb-4 pb-2 border-bottom">
            <div>
              <span className="usf-kicker mb-2">EXPLORE SYSTEMS &amp; EQUIPMENT</span>
              <h2 className="usf-sec2-heading mb-1">More To Explore</h2>
              <p className="text-secondary mb-0" style={{ fontSize: '14.5px' }}>
                Industry-proven casting and formwork systems engineered for long service life.
              </p>
            </div>
            <Link to="/products" className="usf-link-arrow fw-bold text-decoration-none mt-2 mt-md-0">
              <span>VIEW FULL PRODUCT CATALOG</span>
              <span className="usf-arrow-move">→</span>
            </Link>
          </div>

          <div className="row g-4">
            {EXPLORE_CARDS.map((card, idx) => (
              <div key={card.id} className={`col-sm-6 col-lg-3 usf-reveal usf-delay-${(idx % 3) + 1}`}>
                <Link to={card.link} className="usf-sec4-modern-card h-100 d-flex flex-column text-decoration-none">
                  {/* Full-Cover Image Stage */}
                  <div className="usf-sec4-card-media">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="usf-sec4-card-cover-img"
                    />
                    <div className="usf-sec4-card-badges">
                      <span className="usf-badge-red">{card.badge}</span>
                      <span className="usf-badge-navy">{card.category}</span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="usf-sec4-card-body d-flex flex-column flex-grow-1 p-4 bg-white">
                    <div className="usf-sec4-spec-strip mb-2">
                      <span className="usf-sec4-spec-text">{card.spec}</span>
                      <span className="usf-sec4-dot" />
                      <span className="usf-sec4-spec-text">{card.cycles}</span>
                    </div>

                    <h3 className="usf-sec4-modern-title mb-2">
                      {card.title}
                    </h3>

                    <p className="usf-sec4-modern-desc mb-3 text-muted flex-grow-1">
                      {card.desc}
                    </p>

                    <div className="usf-sec4-card-action pt-2 d-flex align-items-center justify-content-between">
                      <span className="usf-sec4-action-label">EXPLORE SYSTEM</span>
                      <span className="usf-sec4-action-arrow">→</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section4;
