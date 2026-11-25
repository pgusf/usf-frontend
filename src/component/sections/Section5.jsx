// src/sections/Section5.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './sections.css';

const HELP_CARDS = [
  {
    id: 'engineering',
    title: 'Engineering Services',
    spec: 'STRUCTURAL LOAD RATINGS',
    badge: 'PE-STAMPED DWGS',
    desc: 'Our licensed foundry engineers provide turnkey structural calculations, custom mold layouts, and sealed DOT submittals.',
    img: '/molds/c2.png',
    btnText: 'Schedule Consultation',
    link: '/request-quote'
  },
  {
    id: 'credit',
    title: 'Commercial Trade Credit',
    spec: 'NET-30 & PROJECT TERMS',
    badge: 'FAST APPROVAL',
    desc: 'Flexible commercial trade accounts tailored for municipal bids, heavy utility contractors, and high-volume precast operations.',
    img: '/molds/c5.png',
    btnText: 'Open Trade Account',
    link: '/register'
  },
  {
    id: 'cad',
    title: 'Technical CAD & Spec Guides',
    spec: '2D DWG / 3D STEP / BIM',
    badge: 'INSTANT ACCESS',
    desc: 'Access over 500+ production-ready shop drawings, standard frame dimensions, and AASHTO M306 load charts ready to download.',
    img: '/molds/t2.png',
    btnText: 'Access CAD Vault',
    link: '/engineering/cad-library'
  },
  {
    id: 'pro',
    title: 'PRO Contractor Desk',
    spec: 'SAME-DAY YARD PICKUP',
    badge: 'PRIORITY DISPATCH',
    desc: 'Direct access to dedicated inside sales for rapid takeoff estimates, material certs, and hot-shot jobsite logistics.',
    img: '/molds/t6.png',
    btnText: 'Contact PRO Desk',
    link: '/login'
  }
];

const Section5 = () => {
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
      className={`usf-section usf-sec5 py-5 ${isVisible ? 'is-visible' : ''}`}
      aria-label="Engineering Support and Foundry Services"
    >
      <div className="container-fluid px-3 px-md-4 px-lg-5">
        {/* SECTION HEADER */}
        <div className="d-flex flex-wrap align-items-end justify-content-between mb-4 pb-2 border-bottom usf-reveal usf-delay-1">
          <div>
            <span className="usf-kicker mb-2">
              <span className="usf-pulse-dot" />
              DIRECT FACTORY &amp; CONTRACTOR SERVICES
            </span>
            <h2 className="usf-sec2-heading mb-1">We’re Here To Help</h2>
            <p className="usf-sec5-sub mb-0">
              Discover all the ways to source your castings and molds, including same-day yard pickup.{' '}
              <Link to="/distributors" className="usf-sec5-inline-link">
                View Distribution Hubs
              </Link>
            </p>
          </div>
          <Link to="/distributors" className="usf-link-arrow fw-bold text-decoration-none mt-2 mt-md-0">
            <span>FIND YOUR REGIONAL YARD</span>
            <span className="usf-arrow-move">→</span>
          </Link>
        </div>

        {/* VISUALIZE IT! HORIZONTAL STRIP (Solid Colors, No Gradients) */}
        <div className="usf-vis-banner usf-reveal usf-delay-1 mb-5">
          <div className="row g-0 align-items-stretch">
            <div className="col-lg-4 usf-vis-left">
              <div className="usf-vis-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <div>
                <div className="usf-vis-label">Visualize it!</div>
                <div className="text-white-50 small">3D Interactive Formwork</div>
              </div>
            </div>

            <div className="col-lg-8 usf-vis-right d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
              <div className="d-flex align-items-center flex-wrap gap-2">
                <div className="usf-vis-tagline">
                  Our Castings &amp; Molds, Your Project Specs
                </div>
                <span className="usf-vis-pill">CAD • STEP • REVIT READY</span>
              </div>
              <Link to="/engineering/cad-library" className="usf-vis-btn flex-shrink-0">
                <span>LAUNCH 3D VIEWER</span>
                <span className="usf-arrow-move">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 4-COLUMN ULTRA-PREMIUM SERVICE CARDS (Full-Fit Cover Images) */}
        <div className="row g-4 mb-5">
          {HELP_CARDS.map((card, idx) => (
            <div key={card.id} className={`col-sm-6 col-lg-3 usf-reveal usf-delay-${(idx % 3) + 1}`}>
              <article className="usf-help-card-pro h-100 d-flex flex-column">
                {/* 100% Full-Fit Cover Image Stage */}
                <div className="usf-help-card-media">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="usf-help-card-cover-img"
                  />
                  <span className="usf-help-card-badge">{card.badge}</span>
                </div>

                {/* Card Body */}
                <div className="usf-help-card-body">
                  <div className="usf-help-spec-strip">{card.spec}</div>
                  <h3 className="usf-help-title">{card.title}</h3>
                  <p className="usf-help-desc">{card.desc}</p>

                  <div className="mt-auto pt-2">
                    <Link to={card.link} className="usf-help-btn-pro">
                      <span>{card.btnText}</span>
                      <span className="usf-arrow-move">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        {/* BOTTOM LOGISTICS / DISPATCH STRIP */}
        <div className="usf-promo-strip usf-reveal usf-delay-3">
          <div className="row align-items-center g-4">
            <div className="col-lg-3">
              <div className="usf-promo-badge-box">
                <div className="usf-promo-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                <div className="usf-promo-brand">
                  Delivery <br />
                  <span>Made Easy.</span>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="usf-promo-headline">
                <span>Fast-Track</span> Municipal &amp; Jobsite Freight
              </div>
              <div className="usf-promo-meta">
                Direct flatbed dispatch, priority yard pickup, and Buy America MTR certs included with every order.
              </div>
            </div>

            <div className="col-lg-3 text-lg-end">
              <Link to="/request-quote" className="usf-sec4-cta-btn">
                <span>SCHEDULE FREIGHT</span>
                <span className="usf-arrow-move">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section5;
