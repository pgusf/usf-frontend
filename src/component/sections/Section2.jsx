// src/sections/Section2.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './sections.css';

const PROJECT_CARDS = [
  {
    id: 'vaults',
    title: 'Utility Vaults',
    tag: 'HEAVY TRAFFIC RATED',
    spec: 'Underground Infrastructure',
    count: '12 Assemblies',
    img: '/molds/c2.png'
  },
  {
    id: 'drainage',
    title: 'Stormwater & Trench',
    tag: 'HIGH-FLOW SYSTEMS',
    spec: 'Curb & Trench Inlets',
    count: '8 Formworks',
    img: '/molds/t1.png'
  },
  {
    id: 'municipal',
    title: 'Municipal Castings',
    tag: 'AASHTO M306',
    spec: 'Frames, Rings & Covers',
    count: '15 Standard Dies',
    img: '/molds/c6.png'
  },
  {
    id: 'precast',
    title: 'Box & Culvert Molds',
    tag: 'RAPID DEMOLDING',
    spec: 'Single & Multi-Cell',
    count: '6 Core Systems',
    img: '/molds/c11.png'
  },
  {
    id: 'channels',
    title: 'Linear Channels',
    tag: 'MODULAR STEEL',
    spec: 'Continuous Sloped Run',
    count: '10 Channel Specs',
    img: '/molds/t4.png'
  },
  {
    id: 'custom',
    title: 'Custom OEM Tooling',
    tag: 'ENGINEERED TO SPEC',
    spec: '3D CAD / CNC Tooling',
    count: 'Turnkey Foundry',
    img: '/molds/c8.png'
  }
];

const EXPLORE_ITEMS = [
  {
    id: 'item-1',
    category: 'vaults',
    series: 'USF VAULT SERIES',
    title: 'Heavy-Duty Square Utility Vault Formwork Assembly',
    rating: 'AASHTO HS-25',
    spec: 'ASTM A536 DUCTILE',
    size: '48 in x 48 in Interior',
    desc: 'Precision steel jacket with mechanical corner strippers for clean daily precast release.',
    badge: 'DOT APPROVED',
    badgeRed: false,
    img: '/molds/c1.png',
    link: '/products/utility-vaults'
  },
  {
    id: 'item-2',
    category: 'drainage',
    series: 'USF TRENCH SERIES',
    title: 'Modular Linear Trench Drain Steel Mold System',
    rating: 'AASHTO H-20',
    spec: 'HIGH-FLOW CAPACITY',
    size: '12 in x 96 in Section',
    desc: 'Hinged exterior walls and interlocking tongue-and-groove joints for continuous drainage channels.',
    badge: 'FAST RELEASE',
    badgeRed: true,
    img: '/molds/t2.png',
    link: '/products/drainage-grates'
  },
  {
    id: 'item-3',
    category: 'municipal',
    series: 'USF FOUNDRY CORE',
    title: 'Collapsible 4-Panel Box Core & Jacket Assembly',
    rating: 'ASTM A536',
    spec: 'ZERO BINDING DESIGN',
    size: '36 in x 36 in Chamber',
    desc: 'Collapsible inner core removes in one hoist pick without dragging cured concrete walls.',
    badge: 'SPECIAL BUILD',
    badgeRed: false,
    img: '/molds/c4.png',
    link: '/products/manhole-covers'
  },
  {
    id: 'item-4',
    category: 'precast',
    series: 'USF PRECAST PRO',
    title: 'Precision Tapered Strip-Ready Chamber Mold',
    rating: 'AASHTO HS-25',
    spec: 'MULTI-POUR CYCLE',
    size: '42 in x 42 in Vault',
    desc: 'Reinforced perimeter bracing with tapered draft angles for rapid floor turnaround.',
    badge: 'HEAVY SERVICE',
    badgeRed: false,
    img: '/molds/c9.png',
    link: '/products/molds'
  },
  {
    id: 'item-5',
    category: 'channels',
    series: 'USF CHANNEL LINE',
    title: 'Reinforced Hinged-Wall Linear Channel Form',
    rating: 'HIGH CYCLE',
    spec: 'USA STEEL FORGED',
    size: '18 in x 120 in Sloped',
    desc: 'Cam-lock hinged walls open in seconds to release precast channels without hammer damage.',
    badge: 'USA MADE',
    badgeRed: true,
    img: '/molds/t6.png',
    link: '/products/channel-molds'
  },
  {
    id: 'item-6',
    category: 'custom',
    series: 'USF CUSTOM OEM',
    title: 'Industrial Trough & Sump Casting Form',
    rating: 'ISO 9001 QA',
    spec: 'PE-STAMPED DWG',
    size: 'Custom Engineering Spec',
    desc: 'Built directly from project CAD/BIM model with integrated lifting anchors and core pins.',
    badge: 'CUSTOM SPEC',
    badgeRed: false,
    img: '/molds/t7.png',
    link: '/products/custom-oem'
  }
];

const Section2 = () => {
  const sectionRef = useRef(null);
  const projectTrackRef = useRef(null);
  const exploreTrackRef = useRef(null);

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

  const scrollTrack = (ref, direction) => {
    if (!ref.current) return;
    const distance = direction === 'next' ? 340 : -340;
    ref.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const visibleItems = EXPLORE_ITEMS;

  return (
    <section
      ref={sectionRef}
      className={`usf-section usf-sec2 py-5 ${isVisible ? 'is-visible' : ''}`}
      aria-label="Project Categories and Product Explorer"
    >
      <div className="container-fluid px-3 px-md-4 px-lg-5">
        {/* TOP CAROUSEL: WHAT PROJECT ARE YOU WORKING ON? */}
        <div className="usf-reveal usf-delay-1 mb-5">
          <div className="usf-sec2-header-bar">
            <div className="usf-sec2-heading-group">
              <span className="usf-kicker mb-2">
                <span className="usf-pulse-dot" />
                PROJECT WORKFLOW &amp; SPEC EXPLORER
              </span>
              <h2>What Project Are You Working On?</h2>
              <p className="usf-sec2-subheading">
                Select your infrastructure application below to filter precision mold formwork,
                DOT castings, and verified submittals.
              </p>
            </div>

            <div className="d-flex align-items-center gap-2">
              <Link
                to="/product-list"
                className="btn btn-sm btn-outline-dark fw-bold px-3 py-2 text-decoration-none"
                style={{ fontSize: '12px', letterSpacing: '0.04em' }}
              >
                VIEW FULL CATALOG
              </Link>
            </div>
          </div>

          {/* Quick Filter Chips */}
          <div className="usf-sec2-filter-bar">
            <Link
              to="/product-list"
              className="usf-filter-chip text-decoration-none"
            >
              All Projects (6)
            </Link>
            {PROJECT_CARDS.map((proj) => (
              <Link
                key={proj.id}
                to={`/product-list?category=${proj.id}`}
                className="usf-filter-chip text-decoration-none"
              >
                {proj.title}
              </Link>
            ))}
          </div>

          {/* Carousel Track */}
          <div className="usf-carousel-wrap">
            <button
              type="button"
              className="usf-carousel-arrow prev"
              aria-label="Scroll projects left"
              onClick={() => scrollTrack(projectTrackRef, 'prev')}
            >
              ‹
            </button>

            <div ref={projectTrackRef} className="usf-carousel-track">
              {PROJECT_CARDS.map((proj) => (
                <Link
                  key={proj.id}
                  to={`/product-list?category=${proj.id}`}
                  className="usf-project-tile"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                  title={`Shop ${proj.title} Formwork`}
                >
                  <div className="usf-project-tile-media">
                    <img
                      src={proj.img}
                      alt={proj.title}
                      className="usf-project-tile-img"
                    />
                    <span className="usf-project-tile-tag">
                      {proj.tag}
                    </span>
                  </div>

                  <div className="usf-project-tile-footer">
                    <div className="usf-project-tile-sub">{proj.spec}</div>
                    <div className="usf-project-tile-title">
                      <span>{proj.title}</span>
                      <span className="usf-project-tile-arrow">→</span>
                    </div>
                  </div>

                  <div className="usf-project-tile-bar" />
                </Link>
              ))}
            </div>

            <button
              type="button"
              className="usf-carousel-arrow next"
              aria-label="Scroll projects right"
              onClick={() => scrollTrack(projectTrackRef, 'next')}
            >
              ›
            </button>
          </div>
        </div>

        {/* BOTTOM CAROUSEL: START EXPLORING */}
        <div className="usf-reveal usf-delay-2 pt-3">
          <div className="usf-sec2-header-bar">
            <div className="usf-sec2-heading-group">
              <span className="usf-kicker mb-2">
                <span className="usf-pulse-dot" />
                VERIFIED CASTINGS &amp; FORMWORK
              </span>
              <h2>Start Exploring Systems</h2>
              <p className="usf-sec2-subheading">
                Industry-proven casting and formwork assemblies engineered for high-cycle repeat pours.
              </p>
            </div>

            <div className="d-flex align-items-center gap-3">
              <Link
                to="/product-list"
                className="usf-link-arrow fw-bold text-decoration-none"
              >
                <span>VIEW FULL CATALOG</span>
                <span className="usf-arrow-move">→</span>
              </Link>
            </div>
          </div>

          <div className="usf-carousel-wrap">
            <button
              type="button"
              className="usf-carousel-arrow prev"
              aria-label="Scroll products left"
              onClick={() => scrollTrack(exploreTrackRef, 'prev')}
            >
              ‹
            </button>

            <div ref={exploreTrackRef} className="usf-carousel-track">
              {visibleItems.map((item) => (
                <Link
                  key={item.id}
                  to={`/product-list?category=${item.category}`}
                  className="usf-explore-card-pro"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                  title={`View ${item.title} in Product Catalog`}
                >
                  {/* Full Cover Image Stage */}
                  <div className="usf-explore-pro-media">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="usf-explore-pro-img"
                    />
                    <div className="usf-explore-pro-badges">
                      <span className="usf-badge-navy">{item.rating}</span>
                      {item.badge && (
                        <span className="usf-badge-red">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="usf-explore-pro-body">
                    <div className="usf-explore-pro-series">{item.series}</div>
                    <h3 className="usf-explore-pro-title">{item.title}</h3>
                    <p className="usf-explore-pro-desc">{item.desc}</p>

                    <div className="usf-explore-pro-meta">
                      <span className="usf-explore-pro-spec">{item.size}</span>
                      <span className="usf-explore-pro-cta">
                        VIEW IN CATALOG
                        <span className="usf-arrow-move">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <button
              type="button"
              className="usf-carousel-arrow next"
              aria-label="Scroll products right"
              onClick={() => scrollTrack(exploreTrackRef, 'next')}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section2;
