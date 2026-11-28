// src/sections/VideoHero/VideoHero.jsx
import React from "react";
import Link from "../../components/AppLink";
import "./videoHero.css";

export default function VideoHero() {
  return (
    <section className="usf-video-hero" aria-label="United States Foundries Showcase">
      {/* Full-bleed looping background video (no controls, no progress bar, no color filter) */}
      <video
        className="usf-vh-video"
        src={`${process.env.PUBLIC_URL}/molds/hero-v1.mp4`}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
        aria-hidden="true"
      />

      {/* Minimal Content Overlay */}
      <div className="usf-vh-content container-fluid px-3 px-md-4 px-lg-5">
        <div className="usf-vh-inner">
          <h1 className="usf-vh-title">
            United States Foundries
          </h1>
          <p className="usf-vh-subtitle">
            Precision Steel Formwork &amp; Precast Tooling.
          </p>
          <div className="usf-vh-actions">
            <Link to="/product-list" className="usf-vh-btn-primary">
              <span>Explore Catalog</span>
              <span className="usf-vh-arrow">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
