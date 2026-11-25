// src/component/sections/HeroSection.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import './sections.css';

const HERO_MODES = [
  {
    id: 'molds',
    number: '01',
    label: 'Parametric Mold Engineering',
    badge: 'PE-CERTIFIED FORMWORK & DIES',
    headline: 'High-Cycle Precast Molds &',
    accent: 'Precision Foundry Tooling',
    description:
      'Heavy-gauge steel formworks, collapsible vault cores, municipal casting dies, and PE-stamped submittals built for zero-binding release, tight dimensional tolerances, and AASHTO HS-25 heavy highway service.',
    ctaText: 'EXPLORE PRODUCT CATALOG',
    ctaLink: '/product-list',
    secondaryText: 'REQUEST 24H PE QUOTE',
    secondaryLink: '/product-list?category=custom',
    specTitle: 'Automated Core Stripping & Tolerance Control',
    specNote: 'Precision draft angles with cam-lock alignment for rapid daily production cycles.',
    hotspots: [
      { id: 'h1', x: '48%', y: '32%', title: 'Collapsible Core', desc: '1-Pick Crane Release (Zero Wall Binding)', tag: 'Q235 STEEL' },
      { id: 'h2', x: '24%', y: '68%', title: 'Heavy Outer Jacket', desc: 'Perimeter Gusset Bracing (3/8" Plate)', tag: 'STRUCTURAL' },
      { id: 'h3', x: '78%', y: '72%', title: 'Corner Strippers', desc: 'AASHTO HS-25 Keyway & Chamfer', tag: 'AASHTO SPEC' }
    ],
    pills: ['AASHTO HS-25 TRAFFIC', '1-PICK CRANE DEMOLD', 'PE-STAMPED DWGS', 'ASTM C478 READY']
  },
  {
    id: 'drawings',
    number: '02',
    label: '50-State Shop Drawings & BIM',
    badge: 'ZERO-REWORK CAD & BIM SUITE',
    headline: 'Certified Shop Drawings &',
    accent: 'Instant DOT Submittals',
    description:
      'Accelerate project approvals with structured 3D BIM models, verified structural load calculations, and state-specific DOT submittal books engineered to eliminate shop floor rework and contractor delays.',
    ctaText: 'VIEW DRAWINGS & BIM',
    ctaLink: '/product-list',
    secondaryText: 'STANDARDS DIRECTORY',
    secondaryLink: '/product-list',
    specTitle: 'Full Multi-Dimensional Clarity & Load Verification',
    specNote: 'Complete rebar schedules, lifter capacities, and PE calculation packages.',
    hotspots: [
      { id: 'h4', x: '42%', y: '28%', title: '3D BIM Geometry', desc: 'Revit & STEP Parametric CAD Models', tag: 'REVIT / DWG' },
      { id: 'h5', x: '68%', y: '52%', title: 'PE Calculation Book', desc: '50-State Licensure DOT Compliant', tag: '50 STATES' },
      { id: 'h6', x: '30%', y: '80%', title: 'Lift Anchor Layout', desc: 'OSHA & PCI Certified Rigging Specs', tag: 'OSHA RATED' }
    ],
    pills: ['50-STATE PE LICENSURE', '3D STEP / DWG / REVIT', 'ZERO REWORK GUARANTEE', 'AASHTO M306']
  },
  {
    id: 'tracking',
    number: '03',
    label: 'Plant Floor & Order Telemetry',
    badge: 'CONNECTED FORMWORK ECOSYSTEM',
    headline: 'Connected Pour Operations &',
    accent: 'Real-Time Plant Telemetry',
    description:
      'Track mold pour schedules, curing telemetry, dimensional QA inspections, and dispatch logistics across an integrated North American network of precast plants and foundry facilities.',
    ctaText: 'BROWSE ACTIVE INVENTORY',
    ctaLink: '/product-list',
    secondaryText: 'PLANT NETWORK HUB',
    secondaryLink: '/product-list',
    specTitle: 'High-Volume Cast Verification & Quality Control',
    specNote: 'Real-time telemetry tracking from batch plant pour to highway installation.',
    hotspots: [
      { id: 'h7', x: '50%', y: '40%', title: 'Pour Sensor Port', desc: 'Internal Temperature & Maturity Logging', tag: 'ASTM C1074' },
      { id: 'h8', x: '35%', y: '65%', title: 'Laser QA Scan', desc: 'Continuous Dimensional Tolerance Check', tag: '±0.030" TOL' },
      { id: 'h9', x: '75%', y: '30%', title: 'QR Asset Passport', desc: 'Full Lot Traceability & Inspection Log', tag: 'LOT TRACE' }
    ],
    pills: ['PLANT TELEMETRY', '100+ YEAR SERVICE LIFE', 'LOT TRACEABILITY', 'FAST DISPATCH']
  }
];

const MOLD_IMAGES = [
  { id: 'm1', src: '/molds/c1.png', label: 'Utility Vault Assembly - 48"x48"', code: 'USF-V4848' },
  { id: 'm2', src: '/molds/c2.png', label: 'Heavy Power Splice Chamber', code: 'USF-PSC72' },
  { id: 'm3', src: '/molds/t1.png', label: 'Sloped Linear Trench Mold', code: 'USF-TR36S' },
  { id: 'm4', src: '/molds/c6.png', label: 'AASHTO M306 Manhole Ring', code: 'USF-MR306' },
  { id: 'm5', src: '/molds/c11.png', label: 'Modular Box Culvert Core', code: 'USF-BC108' },
  { id: 'm6', src: '/molds/t4.png', label: 'Continuous U-Channel Form', code: 'USF-UC24' }
];

const QUICK_CATEGORY_PILLS = [
  { label: 'Utility Vaults', to: '/product-list?category=vaults' },
  { label: 'Stormwater & Trench', to: '/product-list?category=drainage' },
  { label: 'Municipal Castings', to: '/product-list?category=municipal' },
  { label: 'Box Culvert Molds', to: '/product-list?category=precast' },
  { label: 'Linear Channels', to: '/product-list?category=channels' },
  { label: 'Custom OEM Tooling', to: '/product-list?category=custom' }
];

const SIMULATION_LOAD_PRESETS = {
  hs20: {
    label: 'HS-20 STANDARD',
    axleLoad: '32,000 LBS',
    wheelLoad: '16,000 LBS',
    compressiveStress: '3,840 PSI',
    stressPct: '48.0%',
    maxDeflection: '0.009"',
    deflectionLimit: '0.080"',
    safetyFactor: '5.2 : 1',
    status: 'OPTIMAL COMPLIANCE',
    color: '#10B981'
  },
  hs25: {
    label: 'HS-25 SUPER-HEAVY',
    axleLoad: '40,000 LBS',
    wheelLoad: '20,800 LBS',
    compressiveStress: '4,820 PSI',
    stressPct: '60.3%',
    maxDeflection: '0.014"',
    deflectionLimit: '0.080"',
    safetyFactor: '4.1 : 1',
    status: 'AASHTO VERIFIED PASS',
    color: '#10B981'
  },
  faa: {
    label: 'FAA AIRFIELD TAXIWAY',
    axleLoad: '100,000 LBS',
    wheelLoad: '50,000 LBS',
    compressiveStress: '6,450 PSI',
    stressPct: '80.6%',
    maxDeflection: '0.026"',
    deflectionLimit: '0.080"',
    safetyFactor: '3.1 : 1',
    status: 'HEAVY IMPACT CERTIFIED',
    color: '#10B981'
  }
};

const HeroSection = () => {
  const [activeModeIdx, setActiveModeIdx] = useState(0);
  const [viewMode, setViewMode] = useState('sequence'); // 'sequence' | 'video' | 'simulation'
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  // 3D Mouse Parallax Tilt state
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  // Simulation mode active load preset
  const [selectedSimLoad, setSelectedSimLoad] = useState('hs25');

  // Video playback & audio mute
  const videoRef = useRef(null);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);

  // Animated KPI numbers
  const [statesCount, setStatesCount] = useState(0);
  const [toleranceCount, setToleranceCount] = useState(0);
  const [assetsCount, setAssetsCount] = useState(0);
  const [turnaroundCount, setTurnaroundCount] = useState(0);

  const activeMode = HERO_MODES[activeModeIdx];
  const activeSimData = SIMULATION_LOAD_PRESETS[selectedSimLoad];

  // Auto-rotation timer with progress bar
  useEffect(() => {
    if (isPaused || viewMode === 'video' || viewMode === 'simulation') return;

    const intervalTime = 6500;
    const updateInterval = 65;
    const step = (updateInterval / intervalTime) * 100;

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveModeIdx((curr) => (curr + 1) % HERO_MODES.length);
          setActiveImageIdx((curr) => (curr + 1) % MOLD_IMAGES.length);
          return 0;
        }
        return prev + step;
      });
    }, updateInterval);

    return () => clearInterval(progressTimer);
  }, [isPaused, viewMode]);

  // Image cycle inside sequence mode
  useEffect(() => {
    if (viewMode !== 'sequence' || isPaused) return;
    const imgTimer = setInterval(() => {
      setActiveImageIdx((prev) => (prev + 1) % MOLD_IMAGES.length);
    }, 3200);
    return () => clearInterval(imgTimer);
  }, [viewMode, isPaused]);

  // KPI Counter animations on mount
  useEffect(() => {
    const duration = 1400;
    const steps = 40;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const t = step / steps;
      const ease = 1 - Math.pow(1 - t, 3);

      setStatesCount(Math.round(ease * 50));
      setToleranceCount(Number((ease * 99.8).toFixed(1)));
      setAssetsCount(Math.round(ease * 1250));
      setTurnaroundCount(Math.round(ease * 24));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  // 3D Parallax Mouse Handlers
  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within element
    const y = e.clientY - rect.top;  // y position within element
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate subtle tilt angle (max ±5 degrees)
    const rotateY = ((x - centerX) / centerX) * 5;
    const rotateX = -((y - centerY) / centerY) * 5;

    setCardTilt({ x: rotateX, y: rotateY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setCardTilt({ x: 0, y: 0 });
    setIsPaused(false);
  }, []);

  const toggleVideoPlayback = () => {
    if (!videoRef.current) return;
    if (isVideoPlaying) {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    } else {
      videoRef.current.play();
      setIsVideoPlaying(true);
    }
  };

  const toggleVideoMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isVideoMuted;
    setIsVideoMuted(!isVideoMuted);
  };

  return (
    <section
      className="usf-hero-pro"
      aria-label="High-Precision Engineering Hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Animated CAD Blueprint Grid & Coordinates */}
      <div className="usf-hero-blueprint-layer" aria-hidden="true">
        <svg className="usf-hero-cad-grid" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="smallGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1" />
            </pattern>
            <pattern id="grid" width="120" height="120" patternUnits="userSpaceOnUse">
              <rect width="120" height="120" fill="url(#smallGrid)" />
              <path d="M 120 0 L 0 0 0 120" fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Ambient Animated Laser Scan Line across background */}
        <div className="usf-ambient-scan-beam" />

        {/* Technical HUD Corner Markers */}
        <div className="usf-hud-marker top-left">
          <span>COORD: 40.7128°N 74.0060°W</span>
          <span>SYSTEM: USF-FOUNDRY-CAD 2026.4</span>
        </div>
        <div className="usf-hud-marker top-right">
          <span>STANDARD: AASHTO HS-25 / ASTM C478</span>
          <span>SCALE: 1:1 TRUE DIMENSIONAL</span>
        </div>
      </div>

      <div className="container-fluid px-3 px-md-4 px-lg-5 position-relative usf-hero-inner">
        <div className="row align-items-center g-4 g-xl-5">

          {/* LEFT COLUMN: HERO MESSAGING & DISCIPLINE SELECTOR */}
          <div className="col-lg-7">
            
            {/* Top Live Telemetry Badge */}
            <div className="d-flex align-items-center flex-wrap gap-2 gap-sm-3 mb-3">
              <div className="usf-hero-badge-pro">
                <span className="usf-hero-live-dot" />
                <span className="usf-hero-badge-text">{activeMode.badge}</span>
              </div>
              <span className="usf-hero-sub-status">
                <span className="usf-sub-dot" /> 50 STATES PE LICENSED &bull; DOT COMPLIANT
              </span>
            </div>

            {/* Interactive Mode Tabs with Dynamic Fill Bar */}
            <div className="usf-hero-mode-pills mb-4" role="tablist">
              {HERO_MODES.map((mode, idx) => {
                const isActive = idx === activeModeIdx;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`usf-hero-mode-pill ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      setActiveModeIdx(idx);
                      setProgress(0);
                    }}
                  >
                    <span className="usf-mode-pill-num">{mode.number}</span>
                    <span className="usf-mode-pill-name">{mode.label}</span>
                    {isActive && (
                      <span
                        className="usf-mode-pill-bar"
                        style={{ width: `${progress}%` }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Kinetic Main Headline */}
            <div className="usf-hero-title-wrap mb-3">
              <h1 className="usf-hero-headline">
                {activeMode.headline}
                <br />
                <span className="usf-hero-headline-accent">
                  {activeMode.accent}
                </span>
              </h1>
            </div>

            {/* Description Copy */}
            <p className="usf-hero-description mb-4">
              {activeMode.description}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
              <Link to={activeMode.ctaLink} className="usf-hero-cta-btn primary">
                <span>{activeMode.ctaText}</span>
                <span className="usf-cta-arrow">→</span>
              </Link>

              <Link to={activeMode.secondaryLink} className="usf-hero-cta-btn secondary">
                <span>{activeMode.secondaryText}</span>
              </Link>
            </div>

            {/* Quick Product Category Navigation */}
            <div className="usf-hero-quick-cats mb-4">
              <span className="usf-quick-cats-label">QUICK CATEGORIES:</span>
              <div className="usf-quick-cats-list">
                {QUICK_CATEGORY_PILLS.map((cat) => (
                  <Link key={cat.label} to={cat.to} className="usf-quick-cat-chip">
                    <span>{cat.label}</span>
                    <span className="usf-cat-arrow">›</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Real-Time Live Telemetry Metrics Grid */}
            <div className="usf-hero-metrics-grid">
              <div className="usf-kpi-card">
                <div className="usf-kpi-value">
                  <span>{statesCount}</span>
                  <span className="usf-kpi-unit">/50</span>
                </div>
                <div className="usf-kpi-label">STATES PE STAMPED</div>
                <div className="usf-kpi-indicator">
                  <span className="usf-indicator-led active" />
                  <span>DOT LICENSED</span>
                </div>
              </div>

              <div className="usf-kpi-card">
                <div className="usf-kpi-value">
                  <span>{toleranceCount}%</span>
                </div>
                <div className="usf-kpi-label">TOLERANCE PRECISION</div>
                <div className="usf-kpi-indicator">
                  <span className="usf-indicator-led active" />
                  <span>±0.030" VERIFIED</span>
                </div>
              </div>

              <div className="usf-kpi-card">
                <div className="usf-kpi-value">
                  <span>{assetsCount.toLocaleString()}+</span>
                </div>
                <div className="usf-kpi-label">ACTIVE FORMWORKS &amp; DIES</div>
                <div className="usf-kpi-indicator">
                  <span className="usf-indicator-led active" />
                  <span>IN REPEAT POUR</span>
                </div>
              </div>

              <div className="usf-kpi-card">
                <div className="usf-kpi-value">
                  <span>&lt;{turnaroundCount}h</span>
                </div>
                <div className="usf-kpi-label">PE QUOTE TURNAROUND</div>
                <div className="usf-kpi-indicator">
                  <span className="usf-indicator-led active" />
                  <span>DESK ONLINE</span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: 3D INTERACTIVE STAGE CANVAS */}
          <div className="col-lg-5">
            <div
              ref={cardRef}
              className="usf-hero-stage-card"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${cardTilt.x}deg) rotateY(${cardTilt.y}deg)`
              }}
            >

              {/* Stage Top Control Bar */}
              <div className="usf-stage-header">
                <div className="d-flex align-items-center gap-2">
                  <span className="usf-stage-pulse-led" />
                  <span className="usf-stage-title-tag">
                    {viewMode === 'sequence' && 'MOLD SEQUENCE HUD'}
                    {viewMode === 'video' && 'LIVE POUR REEL (1080P)'}
                    {viewMode === 'simulation' && 'AASHTO HS-25 FEA STRESS SIM'}
                  </span>
                </div>

                {/* View Switcher Controls */}
                <div className="usf-stage-view-toggles" role="tablist">
                  <button
                    type="button"
                    className={`usf-stage-view-btn ${viewMode === 'sequence' ? 'is-active' : ''}`}
                    onClick={() => setViewMode('sequence')}
                    title="View Formwork Photo Sequence"
                  >
                    MOLDS
                  </button>
                  <button
                    type="button"
                    className={`usf-stage-view-btn ${viewMode === 'video' ? 'is-active' : ''}`}
                    onClick={() => {
                      setViewMode('video');
                      if (videoRef.current) videoRef.current.play();
                      setIsVideoPlaying(true);
                    }}
                    title="Watch Real Plant Pour Video"
                  >
                    VIDEO
                  </button>
                  <button
                    type="button"
                    className={`usf-stage-view-btn ${viewMode === 'simulation' ? 'is-active' : ''}`}
                    onClick={() => setViewMode('simulation')}
                    title="AASHTO Load Simulation"
                  >
                    LOAD SIM
                  </button>
                </div>
              </div>

              {/* Visual Presentation Canvas */}
              <div className="usf-stage-canvas">
                
                {/* 1. Sequence Mode (Images with Interactive Laser Scan & Hotspots) */}
                {viewMode === 'sequence' && (
                  <div className="usf-stage-media-wrap">
                    <img
                      src={MOLD_IMAGES[activeImageIdx].src}
                      alt={MOLD_IMAGES[activeImageIdx].label}
                      className="usf-stage-main-img"
                    />

                    {/* Laser Scanner Line Sweep */}
                    <div className="usf-laser-scanner-line">
                      <span className="usf-laser-coord">Z: +24.8" | TOL: ±0.030"</span>
                    </div>

                    {/* HUD Corner Reticles */}
                    <div className="usf-stage-hud-overlay">
                      <div className="usf-hud-crosshair top-left" />
                      <div className="usf-hud-crosshair top-right" />
                      <div className="usf-hud-crosshair bottom-left" />
                      <div className="usf-hud-crosshair bottom-right" />
                      <div className="usf-hud-model-caption">
                        <span className="usf-hud-caption-code">{MOLD_IMAGES[activeImageIdx].code}</span>
                        <span>{MOLD_IMAGES[activeImageIdx].label}</span>
                      </div>
                    </div>

                    {/* Interactive Engineering Hotspots */}
                    {activeMode.hotspots.map((hs) => (
                      <div
                        key={hs.id}
                        className={`usf-hotspot-pin ${activeHotspot === hs.id ? 'is-active' : ''}`}
                        style={{ top: hs.y, left: hs.x }}
                        onMouseEnter={() => setActiveHotspot(hs.id)}
                        onMouseLeave={() => setActiveHotspot(null)}
                        onClick={() => setActiveHotspot(activeHotspot === hs.id ? null : hs.id)}
                      >
                        <span className="usf-hotspot-ring" />
                        <span className="usf-hotspot-dot" />

                        {activeHotspot === hs.id && (
                          <div className="usf-hotspot-card">
                            <div className="d-flex align-items-center justify-content-between gap-2 mb-1">
                              <span className="usf-hotspot-title">{hs.title}</span>
                              <span className="usf-hotspot-badge">{hs.tag}</span>
                            </div>
                            <div className="usf-hotspot-desc">{hs.desc}</div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* 2. Live Video Mode with Live Plant Telemetry */}
                {viewMode === 'video' && (
                  <div className="usf-stage-video-wrap">
                    <video
                      ref={videoRef}
                      className="usf-stage-video-el"
                      src="/v1.mp4"
                      autoPlay
                      loop
                      muted={isVideoMuted}
                      playsInline
                    />

                    {/* Live Telemetry Tag */}
                    <div className="usf-video-telemetry-tag">
                      <span className="usf-rec-dot" />
                      <span>LIVE PLANT POUR &bull; LOT #2026-USF-9842B</span>
                    </div>

                    {/* Video Player Floating Controls */}
                    <div className="usf-video-controls-dock">
                      <button
                        type="button"
                        className="usf-video-ctrl-btn"
                        onClick={toggleVideoPlayback}
                        title={isVideoPlaying ? 'Pause Video' : 'Play Video'}
                      >
                        {isVideoPlaying ? 'PAUSE ❚❚' : 'PLAY ▶'}
                      </button>
                      <button
                        type="button"
                        className="usf-video-ctrl-btn"
                        onClick={toggleVideoMute}
                        title={isVideoMuted ? 'Unmute Audio' : 'Mute Audio'}
                      >
                        {isVideoMuted ? 'AUDIO: OFF 🔇' : 'AUDIO: ON 🔊'}
                      </button>
                    </div>

                    {/* Plant Oscilloscope Telemetry Overlay */}
                    <div className="usf-video-sensors-strip">
                      <div className="usf-sensor-item">
                        <span className="usf-sensor-key">STEAM CURE</span>
                        <span className="usf-sensor-val">142.4°F</span>
                      </div>
                      <div className="usf-sensor-item">
                        <span className="usf-sensor-key">VIBRATION</span>
                        <span className="usf-sensor-val">60.2 Hz</span>
                      </div>
                      <div className="usf-sensor-item">
                        <span className="usf-sensor-key">SCC SLUMP</span>
                        <span className="usf-sensor-val">7.5" FLOW</span>
                      </div>
                      <div className="usf-sensor-wave">
                        <svg width="60" height="18" viewBox="0 0 60 18">
                          <path
                            d="M 0 9 Q 7 0, 15 9 T 30 9 T 45 9 T 60 9"
                            fill="none"
                            stroke="#10B981"
                            strokeWidth="2"
                            className="usf-wave-path"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Load Simulation Mode with Interactive Load Presets */}
                {viewMode === 'simulation' && (
                  <div className="usf-stage-sim-wrap">
                    <img
                      src="/molds/c11.png"
                      alt="Load Simulation Structural View"
                      className="usf-stage-main-img opacity-75"
                    />

                    {/* Animated Stress Vectors */}
                    <div className="usf-sim-vectors-layer">
                      <div className="usf-vector-arrow v1">
                        <span>▼ {activeSimData.wheelLoad} WHEEL</span>
                      </div>
                      <div className="usf-vector-arrow v2">
                        <span>▼ {activeSimData.wheelLoad} WHEEL</span>
                      </div>
                      <div className="usf-vector-line l1" />
                      <div className="usf-vector-line l2" />
                    </div>

                    {/* Load Selector Buttons Overlay */}
                    <div className="usf-sim-selector-strip">
                      {Object.keys(SIMULATION_LOAD_PRESETS).map((key) => {
                        const item = SIMULATION_LOAD_PRESETS[key];
                        const isSelected = selectedSimLoad === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            className={`usf-sim-btn ${isSelected ? 'is-selected' : ''}`}
                            onClick={() => setSelectedSimLoad(key)}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Real-Time FEA Telemetry Readout */}
                    <div className="usf-sim-telemetry-panel">
                      <div className="usf-sim-row">
                        <span>APPLIED AXLE LOAD:</span>
                        <strong className="text-white">{activeSimData.axleLoad}</strong>
                      </div>
                      <div className="usf-sim-row">
                        <span>COMPRESSIVE STRESS:</span>
                        <strong style={{ color: activeSimData.color }}>
                          {activeSimData.compressiveStress} ({activeSimData.stressPct})
                        </strong>
                      </div>
                      <div className="usf-sim-row">
                        <span>MAX DEFLECTION:</span>
                        <strong className="text-white">
                          {activeSimData.maxDeflection} / {activeSimData.deflectionLimit}
                        </strong>
                      </div>
                      <div className="usf-sim-row">
                        <span>SAFETY FACTOR:</span>
                        <strong style={{ color: '#10B981' }}>{activeSimData.safetyFactor}</strong>
                      </div>
                      <div className="usf-sim-status-banner">
                        <span className="usf-indicator-led active" />
                        <span>{activeSimData.status}</span>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Interactive Mold Thumbnail Strip (Sequence Mode Only) */}
              {viewMode === 'sequence' && (
                <div className="usf-stage-thumbs-row">
                  {MOLD_IMAGES.map((mold, idx) => (
                    <button
                      key={mold.id}
                      type="button"
                      className={`usf-stage-thumb-btn ${idx === activeImageIdx ? 'is-active' : ''}`}
                      onClick={() => setActiveImageIdx(idx)}
                      title={mold.label}
                    >
                      <img src={mold.src} alt={mold.label} className="usf-stage-thumb-img" />
                      <span className="usf-stage-thumb-label">{mold.code}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Stage Bottom Specifications Panel */}
              <div className="usf-stage-footer">
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <span className="usf-stage-spec-title">{activeMode.specTitle}</span>
                  <span className="usf-stage-spec-cad">CAD VER: 2026.4</span>
                </div>
                <p className="usf-stage-spec-note mb-2">{activeMode.specNote}</p>

                {/* Technical Feature Pills */}
                <div className="usf-stage-pills-row">
                  {activeMode.pills.map((pill, idx) => (
                    <span
                      key={pill}
                      className={`usf-stage-pill ${idx === 0 ? 'red' : ''}`}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* CONTINUOUS HIGH-TECH RED ENGINEERING MARQUEE */}
      <div className="usf-hero-ticker-pro" aria-hidden="true">
        <div className="usf-ticker-track-pro">
          <span>&bull;</span>
          <span>UNITED STATES FOUNDRIES &amp; PRECAST ENGINEERING GROUP</span>
          <span>&bull;</span>
          <span>AASHTO HS-25 &amp; H-20 TRAFFIC CERTIFIED</span>
          <span>&bull;</span>
          <span>PARAMETRIC STEEL MOLDS &amp; COLLAPSIBLE VAULT CORES</span>
          <span>&bull;</span>
          <span>50-STATE PE STAMPING &amp; PRODUCTION DRAWINGS</span>
          <span>&bull;</span>
          <span>STORMWATER INLETS, CULVERTS &amp; TRENCH SYSTEMS</span>
          <span>&bull;</span>
          <span>BUY AMERICA COMPLIANT &amp; ASTM C478 VERIFIED</span>
          <span>&bull;</span>
          <span>UNITED STATES FOUNDRIES &amp; PRECAST ENGINEERING GROUP</span>
          <span>&bull;</span>
          <span>AASHTO HS-25 &amp; H-20 TRAFFIC CERTIFIED</span>
          <span>&bull;</span>
          <span>PARAMETRIC STEEL MOLDS &amp; COLLAPSIBLE VAULT CORES</span>
          <span>&bull;</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
