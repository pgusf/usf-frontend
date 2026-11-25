// src/sections/Section1.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './sections.css';

const Section1 = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);
  const [cActive, setCActive] = useState(0);
  const [tActive, setTActive] = useState(0);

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

  useEffect(() => {
    const timer = setInterval(() => {
      setCActive((prev) => (prev + 1) % 12);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTActive((prev) => (prev + 1) % 7);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`usf-section usf-section--flush-top pb-5 ${isVisible ? 'is-visible' : ''}`}
      aria-label="Foundry Operations and Motion Showcase"
    >
      <div className="container-fluid px-3 px-md-4 px-lg-5 pt-3 pt-lg-4">
        {/* TOP WIDE BANNER */}
        <article className="usf-hero-banner usf-reveal usf-delay-1 bg-white mb-4">
          <div className="row g-0 align-items-stretch">
            <div className="col-lg-7 d-flex flex-column justify-content-center p-4 p-lg-5">
              <span className="usf-kicker mb-3">
                <span className="usf-pulse-dot" />
                UNITED STATES FOUNDRIES • JUST HIGHER STANDARDS!
              </span>

              <h2 className="usf-section-title mb-3">
                Built for Clean Release, Exact Tolerances &amp; Heavy Service
              </h2>

              <p className="usf-section-lead mb-3">
                Every mold assembly and casting stage is engineered to hold tight geometry
                under repeated thermal and mechanical loads while keeping stripping smooth
                and predictable on the floor.
              </p>

              <p className="usf-sub-note mb-4">
                Heavy-gauge steel reinforcement, precision alignment locks, and repeatable
                cycle performance built for municipal and industrial demand.
              </p>

              <div className="d-flex flex-wrap align-items-center gap-3">
                <Link to="/products" className="btn usf-btn-red">
                  <span>EXPLORE CAPABILITIES</span>
                  <span className="usf-arrow-move">→</span>
                </Link>
              </div>
            </div>

            <div className="col-lg-5 usf-hero-stage p-4 d-flex align-items-center justify-content-center">
              <div className="usf-ambient-bar" />
              <div className="usf-frame-track w-100">
                <img src="/molds/c1.png" alt="Mold stage 1" className={`usf-stage-img contain ${cActive === 0 ? 'is-active' : ''}`} />
                <img src="/molds/c2.png" alt="Mold stage 2" className={`usf-stage-img contain ${cActive === 1 ? 'is-active' : ''}`} />
                <img src="/molds/c3.png" alt="Mold stage 3" className={`usf-stage-img contain ${cActive === 2 ? 'is-active' : ''}`} />
                <img src="/molds/c4.png" alt="Mold stage 4" className={`usf-stage-img contain ${cActive === 3 ? 'is-active' : ''}`} />
                <img src="/molds/c5.png" alt="Mold stage 5" className={`usf-stage-img contain ${cActive === 4 ? 'is-active' : ''}`} />
                <img src="/molds/c6.png" alt="Mold stage 6" className={`usf-stage-img contain ${cActive === 5 ? 'is-active' : ''}`} />
                <img src="/molds/c7.png" alt="Mold stage 7" className={`usf-stage-img contain ${cActive === 6 ? 'is-active' : ''}`} />
                <img src="/molds/c8.png" alt="Mold stage 8" className={`usf-stage-img contain ${cActive === 7 ? 'is-active' : ''}`} />
                <img src="/molds/c9.png" alt="Mold stage 9" className={`usf-stage-img contain ${cActive === 8 ? 'is-active' : ''}`} />
                <img src="/molds/c10.png" alt="Mold stage 10" className={`usf-stage-img contain ${cActive === 9 ? 'is-active' : ''}`} />
                <img src="/molds/c11.png" alt="Mold stage 11" className={`usf-stage-img contain ${cActive === 10 ? 'is-active' : ''}`} />
                <img src="/molds/c12.png" alt="Mold stage 12" className={`usf-stage-img contain ${cActive === 11 ? 'is-active' : ''}`} />
              </div>
            </div>
          </div>
        </article>

        {/* BOTTOM 2-COLUMN BOOTSTRAP ROW */}
        <div className="row g-4">
          {/* LEFT CARD: t1 - t7 Direct Images */}
          <div className="col-md-6">
            <article className="usf-feature-card usf-reveal usf-delay-2 h-100 d-flex flex-column bg-white">
              <div className="usf-card-media position-relative p-3">
                <img src="/molds/t1.png" alt="Mold sequence 1" className={`usf-stage-img contain padded ${tActive === 0 ? 'is-active' : ''}`} />
                <img src="/molds/t2.png" alt="Mold sequence 2" className={`usf-stage-img contain padded ${tActive === 1 ? 'is-active' : ''}`} />
                <img src="/molds/t3.png" alt="Mold sequence 3" className={`usf-stage-img contain padded ${tActive === 2 ? 'is-active' : ''}`} />
                <img src="/molds/t4.png" alt="Mold sequence 4" className={`usf-stage-img contain padded ${tActive === 3 ? 'is-active' : ''}`} />
                <img src="/molds/t5.png" alt="Mold sequence 5" className={`usf-stage-img contain padded ${tActive === 4 ? 'is-active' : ''}`} />
                <img src="/molds/t6.png" alt="Mold sequence 6" className={`usf-stage-img contain padded ${tActive === 5 ? 'is-active' : ''}`} />
                <img src="/molds/t7.png" alt="Mold sequence 7" className={`usf-stage-img contain padded ${tActive === 6 ? 'is-active' : ''}`} />
              </div>

              <div className="p-4 d-flex flex-column flex-grow-1">
                <p className="usf-card-desc mb-2">
                  Smooth panel separation and rigid side-wall bracing help maintain
                  consistent dimensions across long production runs with minimal downtime.
                </p>
                <p className="usf-sub-note mb-4">
                  Designed for fast setup, balanced load distribution, and dependable wear life.
                </p>

                <div className="mt-auto pt-3 usf-card-footer d-flex align-items-center justify-content-between">
                  <Link to="/engineering" className="usf-link-arrow">
                    <span>LEARN MORE</span>
                    <span className="usf-arrow-move">→</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* RIGHT CARD: Full size video fitting the section */}
          <div className="col-md-6">
            <article className="usf-video-card usf-reveal usf-delay-3 h-100 text-white">
              <video
                className="usf-video-full"
                autoPlay
                loop
                muted
                playsInline
                disablePictureInPicture
              >
                <source src="/v1.mp4" type="video/mp4" />
                <source src="/molds/v1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              <div className="usf-video-overlay">
                <span className="usf-chip usf-chip--red mb-2 align-self-start position-static">
                  LIVE SHOP-FLOOR MOTION
                </span>
                <p className="usf-card-desc text-white mb-2 fw-semibold">
                  Watch live shop-floor motion showing how structural components come
                  together with precision and durability at every step.
                </p>
                <p className="usf-sub-note light mb-3">
                  Engineered standards backed by hands-on foundry craftsmanship.
                </p>

                <div className="pt-2 usf-card-footer light d-flex align-items-center justify-content-between">
                  <Link to="/request-quote" className="usf-link-arrow light">
                    <span>GET IN TOUCH</span>
                    <span className="usf-arrow-move">→</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section1;