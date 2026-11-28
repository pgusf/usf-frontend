import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Link from "../../components/AppLink";
import Icon from "../../components/Icon";
import PrecastScene from "./PrecastScene";
import { heroTabs, heroChips, heroStats, standards } from "../../data/homeData";

const ROTATING_TEXTS = [
  {
    prefix: "United States",
    highlight: "Foundries.",
    line2: "Precision Tooling & Molds.",
    badge: "50-STATE PE LICENSED",
    color: "#BA0C2F", // Brand Red
    accentBg: "rgba(186, 12, 47, 0.15)",
    tag: "AASHTO HS-25 TRAFFIC CERTIFIED",
    lead: "High-cycle heavy-gauge steel formworks, collapsible cores, precision municipal casting dies, and 50-state PE stamped engineering with USF verified plants across North America."
  },
  {
    prefix: "Parametric Heavy",
    highlight: "Formwork.",
    line2: "Zero-Binding Stripping.",
    badge: "1-PICK CRANE DEMOLD",
    color: "#10B981", // Certified Green
    accentBg: "rgba(16, 185, 129, 0.15)",
    tag: "CAM-LOCK TIGHT ALIGNMENT",
    lead: "Engineered heavy steel jackets and collapsible vault cores designed for rapid daily stripping cycles, tight dimensional tolerances, and zero wall binding."
  },
  {
    prefix: "High-Cycle",
    highlight: "Steel Molds.",
    line2: "1,500+ Repeat Casts.",
    badge: "±0.030\" TOLERANCE",
    color: "#F59E0B", // Solid Technical Amber
    accentBg: "rgba(245, 158, 11, 0.15)",
    tag: "Q235 REINFORCED PERIMETER",
    lead: "Machined draft angles, Q235 perimeter bracing, and custom foundry casting tooling built for long-term production longevity and maximum plant throughput."
  },
  {
    prefix: "DOT-Certified",
    highlight: "CAD Solutions.",
    line2: "Instant 3D Submittals.",
    badge: "BUY AMERICA COMPLIANT",
    color: "#FFFFFF", // Diamond White
    accentBg: "rgba(255, 255, 255, 0.15)",
    tag: "24-HOUR PE DESK TURNAROUND",
    lead: "Full structural calculations, 3D STEP & Revit BIM models, and state DOT compliant standard packages engineered to eliminate contractor delays."
  }
];

export default function Hero() {
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const [q, setQ] = useState("");
  const rig = useRef(null);

  // Big Text Rotation state
  const [textIdx, setTextIdx] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentText = ROTATING_TEXTS[textIdx];

  // Auto-rotation timer with progress bar
  useEffect(() => {
    if (isPaused) return;

    const intervalTime = 3800;
    const updateInterval = 40;
    const step = (updateInterval / intervalTime) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsFlipping(true);
          setTimeout(() => {
            setTextIdx((curr) => (curr + 1) % ROTATING_TEXTS.length);
            setIsFlipping(false);
          }, 240);
          return 0;
        }
        return prev + step;
      });
    }, updateInterval);

    return () => clearInterval(timer);
  }, [isPaused]);

  // Pointer tilt for the 3D scene (skipped when the user prefers reduced motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf = 0;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = rig.current;
        if (!el) return;
        el.style.setProperty("--ry", `${((e.clientX / window.innerWidth - 0.5) * 26).toFixed(1)}deg`);
        el.style.setProperty("--rx", `${((e.clientY / window.innerHeight - 0.5) * -14).toFixed(1)}deg`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  const handleSelectText = (idx) => {
    if (idx === textIdx) return;
    setIsFlipping(true);
    setProgress(0);
    setTimeout(() => {
      setTextIdx(idx);
      setIsFlipping(false);
    }, 200);
  };

  const go = (term) =>
    navigate(`/category/${heroTabs[tab].slug}${term ? `?q=${encodeURIComponent(term)}` : ""}`);

  return (
    <section id="hero-engineering-section" className="hero" aria-labelledby="hero-title">
      <div className="hx-wrap hero-grid">
        <div
          className="hero-copy"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Top Live Telemetry Badge with Flashing Indicator */}
          <div className="d-flex align-items-center flex-wrap gap-2 gap-sm-3 mb-3">
            <div className="usf-live-hud-badge">
              <span className="usf-hud-pulse-dot" style={{ backgroundColor: currentText.color }} />
              <span className="usf-hud-badge-text">{currentText.badge}</span>
            </div>
            <span className="usf-hud-status-text">
              &bull; {currentText.tag}
            </span>
          </div>

          {/* Interactive Mode Pills Switcher with Active Progress Bar */}
          <div className="usf-hero-pills-row" role="tablist" aria-label="Hero Specializations">
            {ROTATING_TEXTS.map((item, idx) => {
              const isActive = idx === textIdx;
              return (
                <button
                  key={item.badge}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`usf-hero-rot-pill ${isActive ? "is-active" : ""}`}
                  onClick={() => handleSelectText(idx)}
                >
                  <span className="usf-pill-idx">0{idx + 1}</span>
                  <span className="usf-pill-label">{item.highlight.replace(".", "")}</span>
                  {isActive && (
                    <span
                      className="usf-pill-progress-bar"
                      style={{ width: `${progress}%`, backgroundColor: item.color }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Next-Level Kinetic Hero Big Text Headline */}
          <div className="usf-big-text-wrapper">
            {/* Animated Laser Scanner Sweep across headline */}
            <div className="usf-headline-laser-beam" />

            <h1 id="hero-title" className="hero-title usf-kinetic-title">
              {/* Line 1: Main Brand Prefix & Dynamic Highlight */}
              <span className={`usf-title-line1 ${isFlipping ? "is-leaving" : "is-entering"}`}>
                <span className="usf-title-white">{currentText.prefix} </span>
                <span
                  className="usf-title-accent"
                  style={{
                    color: currentText.color,
                    borderBottomColor: currentText.color
                  }}
                >
                  {currentText.highlight}
                </span>
              </span>

              {/* Line 2: Dynamic Rotating Specialization Line */}
              <span
                className={`hero-line2 usf-title-line2 ${isFlipping ? "is-leaving" : "is-entering"}`}
                data-text={currentText.line2}
                style={{
                  color: "#FFFFFF",
                  borderLeftColor: currentText.color
                }}
              >
                {currentText.line2}
              </span>
            </h1>

            {/* Solid Laser Underline Accent */}
            <div
              className="usf-title-underline-laser"
              style={{ backgroundColor: currentText.color }}
            />
          </div>

          {/* Dynamic Hero Description */}
          <p className={`hero-lead ${isFlipping ? "fade-out" : "fade-in"}`}>
            {currentText.lead}
          </p>

          {/* Search Bar */}
          <form
            className="hsearch hero-in"
            style={{ "--i": 4 }}
            onSubmit={(e) => {
              e.preventDefault();
              go(q.trim());
            }}
            role="search"
          >
            <div className="hsearch-tabs" role="tablist" aria-label="Search in">
              {heroTabs.map((t, i) => (
                <button
                  key={t.label}
                  type="button"
                  role="tab"
                  aria-selected={tab === i}
                  className={tab === i ? "on" : ""}
                  onClick={() => setTab(i)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="hsearch-row">
              <Icon name="search" size={20} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label="Search precast"
                placeholder="Search size, load rating, ASTM spec or product"
              />
              <button className="hx-btn" type="submit">
                Search
              </button>
            </div>
          </form>

          {/* Popular Search Chips */}
          <div className="hero-chips hero-in" style={{ "--i": 5 }}>
            <span>Popular:</span>
            {heroChips.map((c) => (
              <button key={c} type="button" onClick={() => go(c)}>
                {c}
              </button>
            ))}
          </div>

          {/* Primary Action Buttons */}
          <div className="hero-cta hero-in" style={{ "--i": 6 }}>
            <Link className="hx-btn hx-btn--light" to="/category/all">
              Shop USF Products
            </Link>
            <Link className="hx-link" to="/category/molds">
              Request 24h PE Quote <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>

        {/* 3D Precast Interactive Scene */}
        <PrecastScene rigRef={rig} />
      </div>

      {/* KPI Stats Strip */}
      <div className="hx-wrap">
        <dl className="hero-stats">
          {heroStats.map((s) => (
            <div key={s.l}>
              <dt>{s.n}</dt>
              <dd>{s.l}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Standards Marquee Strip */}
      <div className="hero-strip" aria-label="Standards covered">
        <div className="hero-strip-track">
          {[...standards, ...standards].map((s, i) => (
            <span key={i} aria-hidden={i >= standards.length}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
