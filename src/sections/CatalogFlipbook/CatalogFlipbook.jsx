import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "../../components/AppLink";
import { CATALOGS } from "../../data/flipbookCatalog";
import { products } from "../../data/products";
import CatalogSchematic from "./CatalogSchematics";
import "./catalogFlipbook.css";

/* Synthesize a crisp paper-flip sound using Web Audio API */
function playFlipSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const duration = 0.13;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.24;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1450, ctx.currentTime);
    filter.Q.setValueAtTime(1.2, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.32, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
    noise.onended = () => ctx.close().catch(() => {});
  } catch {
    /* ignore audio errors */
  }
}

function CatalogPageView({ pageData, chapters, catalogId, onOpenSpecModal }) {
  if (!pageData) return null;
  const chapter = chapters.find((c) => c.id === pageData.chapterId);

  /* CAD Drawing Sheet uses its own full-bleed header & title-block footer */
  if (pageData.layout === "cad-sheet") {
    return (
      <article className="fb-page fb-page--cad-sheet">
        <header className="fb-cad-topbar">
          <strong>{pageData.sheetTitle}</strong>
          <span>{pageData.sheetCat}</span>
        </header>

        <div className="fb-cad-body">
          <div className="fb-cad-render">
            <img src={pageData.heroImg} alt={pageData.sheetTitle} loading="lazy" />
          </div>
          <div className="fb-cad-side">
            <div className="fb-cad-schematic-box">
              <span className="fb-cad-mini-label">CROSS-SECTION CAD</span>
              <CatalogSchematic type={pageData.schematicType} />
            </div>
            <div className="fb-cad-notes">
              <span>FABRICATION &amp; QA NOTES</span>
              <ul>
                <li>Laser-checked steel form tolerances (±1.5 mm)</li>
                <li>OSHA &amp; PCI certified lifting anchors</li>
                <li>3D STEP, AutoCAD DWG &amp; PE stamp ready</li>
              </ul>
            </div>
            {pageData.specs && (
              <div className="fb-cad-specs-grid">
                {pageData.specs.map(([k, v]) => (
                  <div key={k} className="fb-cad-spec-cell">
                    <span>{k}</span>
                    <strong>{v}</strong>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <footer className="fb-cad-titleblock">
          <span className="fb-tb-brand">PRECAST DRAWINGS</span>
          <span className="fb-tb-dwg">{pageData.dwgCode}</span>
          <span className="fb-tb-sheet">{pageData.sheetNum}</span>
        </footer>
      </article>
    );
  }

  /* CAD Navy Book Cover (Catalog 03 Page 1) */
  if (pageData.layout === "cad-cover") {
    return (
      <article className="fb-page fb-page--cad-cover">
        <div className="fb-cad-cover-left">
          <span className="fb-cad-book-code">{pageData.bookCode}</span>
          <h3>{pageData.title}</h3>
          <p>{pageData.lead}</p>
          <div className="fb-cad-cover-pills">
            {pageData.pills.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
        <div className="fb-cad-cover-right">
          <img src={pageData.heroImg} alt={pageData.title} loading="lazy" />
        </div>
      </article>
    );
  }

  return (
    <article className={`fb-page fb-page--${pageData.layout} fb-page-theme--${catalogId}`}>
      {pageData.spineLabel && (
        <div className="fb-spine-tag" style={{ borderLeftColor: chapter?.color || "#0b2a4f" }}>
          <span>{pageData.spineLabel}</span>
        </div>
      )}

      {/* CATALOG 01: EDITORIAL FULL-BLEED COVER (PAGE 1) */}
      {pageData.layout === "editorial-cover-left" && (
        <div className="fb-ed-cover">
          <div className="fb-ed-cover-panel">
            <span className="fb-ed-tag">{pageData.tag}</span>
            <div className="fb-ed-ring" aria-hidden="true" />
            <div className="fb-ed-copy">
              <small>{pageData.kicker}</small>
              <h3>{pageData.title}</h3>
              <p>{pageData.subtitle}</p>
            </div>
          </div>
          <div className="fb-ed-cover-photo">
            <img src={pageData.heroImg} alt={pageData.title} loading="lazy" />
          </div>
        </div>
      )}

      {/* CATALOG 01: FULL-BLEED TEAL KPI CIRCLES (PAGE 2) */}
      {pageData.layout === "editorial-kpi-right" && (
        <div className="fb-ed-kpi">
          <h4>{pageData.heading}</h4>
          <div className="fb-kpi-grid">
            {pageData.kpis.map((k) => (
              <div key={k.label} className="fb-kpi-item">
                <div className="fb-kpi-circle">{k.num}</div>
                <span>{k.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FULL-BLEED 2x2 PHOTO MOSAIC PAGE */}
      {pageData.layout === "mosaic-page" && (
        <div className="fb-mosaic-wrap">
          <div className="fb-mosaic-head">
            <div>
              <span className="fb-kicker">{pageData.kicker}</span>
              <h3>{pageData.title}</h3>
            </div>
          </div>
          <div className="fb-mosaic-grid">
            {pageData.mosaic.map((item) => (
              <figure key={item.label} className="fb-mosaic-tile">
                <img src={item.img} alt={item.label} loading="lazy" />
                <figcaption>{item.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {/* DENSE ZERO-GAP SPEC SHEET PAGE */}
      {pageData.layout === "spec-dense" && (
        <div className="fb-spec-dense">
          <div className="fb-spec-top">
            <div className="fb-spec-apps">
              <p className="fb-spec-heading">{pageData.heading}</p>
              <div className="fb-apps-row">
                {pageData.applications.map((app) => (
                  <div key={app.name} className="fb-app-tile">
                    <div className="fb-app-img">
                      <img src={app.img} alt={app.name} loading="lazy" />
                    </div>
                    <strong>{app.name}</strong>
                    <span>{app.std}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="fb-highlights-box">
              <h5>{pageData.highlightsTitle}</h5>
              <ul>
                {pageData.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="fb-spec-mid-strip">
            <div>
              <span>CAD &amp; BIM</span>
              <strong>3D STEP &amp; DWG Ready</strong>
            </div>
            <div>
              <span>QA TESTING</span>
              <strong>PE-Stamped Submittals</strong>
            </div>
            <div>
              <span>DISPATCH</span>
              <strong>OH • PA • NY Foundries</strong>
            </div>
          </div>

          <div className="fb-spec-table-wrap">
            <div className="fb-spec-table-head">
              <h5>{pageData.tableTitle}</h5>
            </div>
            <table className="fb-table">
              <thead>
                <tr>
                  {pageData.columns.map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pageData.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CATALOG 02: USA FLAG COVER */}
      {pageData.layout === "usa-cover" && (
        <div className="fb-usa-cover">
          <div className="fb-usa-stripe-bar" aria-hidden="true" />
          <div className="fb-usa-cover-main">
            <div className="fb-usa-copy">
              <div className="fb-usa-canton">★ ★ ★ BUY AMERICA • MADE IN USA ★ ★ ★</div>
              <span className="fb-usa-kicker">{pageData.kicker}</span>
              <h3>{pageData.title}</h3>
              <p>{pageData.lead}</p>
              <div className="fb-cover-badges">
                {pageData.badges.map((b) => (
                  <span key={b} className="fb-badge">
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <div className="fb-usa-hero-frame">
              <img src={pageData.heroImg} alt={pageData.title} loading="lazy" />
              <span className="fb-usa-hero-cap">DOMESTIC FOUNDRY SERIES</span>
            </div>
          </div>
          <div className="fb-usa-stripe-bar fb-usa-stripe-bar--bottom" aria-hidden="true" />
        </div>
      )}

      {/* CATALOG 02: USA 4-QUADRANT FOUNDRY MISSION */}
      {pageData.layout === "usa-mission" && (
        <div className="fb-usa-mission">
          <h4>{pageData.heading}</h4>
          <div className="fb-usa-cards">
            {pageData.cards.map((c) => (
              <div key={c.title} className="fb-usa-card">
                <div className="fb-usa-card-top">
                  <img src={c.img} alt={c.title} loading="lazy" />
                  <div>
                    <span>{c.tag}</span>
                    <strong>{c.title}</strong>
                  </div>
                </div>
                <p>{c.text}</p>
                <div className="fb-usa-card-stat">{c.stat}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CATALOG 02: 3-COLUMN INFRASTRUCTURE CARDS */}
      {pageData.layout === "infra-columns" && (
        <div className="fb-infra">
          <div className="fb-infra-head">
            <small>{pageData.kicker}</small>
            <h4>{pageData.heading}</h4>
          </div>
          <div className="fb-infra-grid">
            {pageData.columns.map((col) => (
              <div key={col.title} className="fb-infra-col">
                <div className="fb-infra-img">
                  <img src={col.img} alt={col.title} loading="lazy" />
                  <span>{col.std}</span>
                </div>
                <div className="fb-infra-spec">{col.spec}</div>
                <strong>{col.title}</strong>
                <p>{col.desc}</p>
                {col.bullets && (
                  <ul className="fb-infra-list">
                    {col.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {col.meta && <div className="fb-infra-meta">{col.meta}</div>}
              </div>
            ))}
          </div>
        </div>
      )}

      <footer className="fb-page-footer">
        <span className="fb-pf-num">{String(pageData.page).padStart(2, "0")}</span>
        <span className="fb-pf-brand">{pageData.footerBrand}</span>
        <span className="fb-pf-tag">PEG × USF</span>
      </footer>
    </article>
  );
}

export default function CatalogFlipbook() {
  const [activeCatalogId, setActiveCatalogId] = useState("blueprint");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState("2page");
  const [isPlaying, setIsPlaying] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [zoomed, setZoomed] = useState(false);
  const [flipState, setFlipState] = useState(null);
  const [goInput, setGoInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [modalProductId, setModalProductId] = useState(null);

  const studioRef = useRef(null);
  const touchStartX = useRef(null);
  const flipTimerRef = useRef(null);

  const activeCatalog = CATALOGS.find((c) => c.id === activeCatalogId) || CATALOGS[0];
  const pages = activeCatalog.pages;
  const chapters = activeCatalog.chapters;
  const totalPages = pages.length;
  const totalSpreads = Math.ceil(totalPages / 2);

  const handleSelectCatalog = (id) => {
    if (id === activeCatalogId) return;
    if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    setFlipState(null);
    setIsPlaying(false);
    setSearchQuery("");
    setActiveCatalogId(id);
    setCurrentPage(1);
  };

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const sync = () => {
      if (mq.matches) setViewMode("1page");
    };
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  }, []);

  const leftPageNum = viewMode === "2page" ? (currentPage % 2 === 0 ? currentPage - 1 : currentPage) : currentPage;
  const rightPageNum = viewMode === "2page" && leftPageNum < totalPages ? leftPageNum + 1 : null;

  const leftPage = pages.find((p) => p.page === leftPageNum);
  const rightPage = rightPageNum ? pages.find((p) => p.page === rightPageNum) : null;
  const activeChapterId = leftPage?.chapterId || chapters[0]?.id;

  const triggerFlip = useCallback(
    (targetPage, dir) => {
      const clamped = Math.min(Math.max(targetPage, 1), totalPages);
      const normalized = viewMode === "2page" && clamped % 2 === 0 ? clamped - 1 : clamped;
      if (normalized === leftPageNum && viewMode === "2page") return;
      if (clamped === currentPage && viewMode === "1page") return;

      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
      if (soundOn) playFlipSound();

      const nextLeftNum = viewMode === "2page" ? normalized : clamped;
      const nextRightNum = viewMode === "2page" && nextLeftNum < totalPages ? nextLeftNum + 1 : null;

      const nextLeft = pages.find((p) => p.page === nextLeftNum);
      const nextRight = nextRightNum ? pages.find((p) => p.page === nextRightNum) : null;

      if (viewMode === "2page") {
        setFlipState({
          dir,
          frontPage: dir === "next" ? rightPage : leftPage,
          backPage: dir === "next" ? nextLeft : nextRight,
          underLeft: dir === "next" ? leftPage : nextLeft,
          underRight: dir === "next" ? nextRight : rightPage,
        });
      } else {
        setFlipState({
          dir,
          frontPage: leftPage,
          backPage: nextLeft,
          underLeft: nextLeft,
          underRight: null,
        });
      }

      setCurrentPage(nextLeftNum);
      flipTimerRef.current = setTimeout(() => {
        setFlipState(null);
      }, 650);
    },
    [viewMode, leftPageNum, currentPage, soundOn, leftPage, rightPage, pages, totalPages]
  );

  const handlePageClick = (e, side) => {
    if (e.target.closest("a, button, input")) return;
    if (viewMode === "1page") {
      handleNext();
      return;
    }
    if (side === "right") handleNext();
    if (side === "left") handlePrev();
  };

  const handleNext = useCallback(() => {
    const step = viewMode === "2page" ? 2 : 1;
    if (leftPageNum + step > totalPages) {
      triggerFlip(1, "next");
    } else {
      triggerFlip(leftPageNum + step, "next");
    }
  }, [viewMode, leftPageNum, triggerFlip, totalPages]);

  const handlePrev = useCallback(() => {
    const step = viewMode === "2page" ? 2 : 1;
    if (leftPageNum - step < 1) {
      triggerFlip(totalPages, "prev");
    } else {
      triggerFlip(leftPageNum - step, "prev");
    }
  }, [viewMode, leftPageNum, triggerFlip, totalPages]);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(handleNext, 4500);
    return () => clearInterval(id);
  }, [isPlaying, handleNext]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape" && isFullscreen) setIsFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleNext, handlePrev, isFullscreen]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement && studioRef.current?.requestFullscreen) {
      studioRef.current.requestFullscreen().catch(() => setIsFullscreen((v) => !v));
    } else if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      setIsFullscreen((v) => !v);
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const searchResults = searchQuery.trim()
    ? pages
        .filter((p) => JSON.stringify(p).toLowerCase().includes(searchQuery.toLowerCase()))
        .slice(0, 5)
    : [];

  const handleGoSubmit = (e) => {
    e.preventDefault();
    const num = parseInt(goInput, 10);
    if (!isNaN(num) && num >= 1 && num <= totalPages) {
      triggerFlip(num, num >= currentPage ? "next" : "prev");
      setGoInput("");
    }
  };

  const handleShare = () => {
    const url = `${window.location.origin}${window.location.pathname}#catalog=${activeCatalogId}-p${leftPageNum}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    showToast(`Copied link to ${activeCatalog.shortName} (Page ${leftPageNum})`);
  };

  const modalProduct = modalProductId ? products.find((p) => p.id === modalProductId) : null;

  return (
    <section
      ref={studioRef}
      id="catalog-flipbook"
      className={`fb-studio fb-studio--${activeCatalogId} ${isFullscreen ? "fb-studio--fs" : ""}`}
      aria-labelledby="fb-title"
    >
      <div className="fb-wrap">
        {/* MODERN CATALOG SWITCHER PILLS */}
        <div className="fb-switcher" role="tablist" aria-label="Select Digital Catalog">
          {CATALOGS.map((cat) => {
            const active = cat.id === activeCatalogId;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`fb-switch-pill fb-switch-pill--${cat.id} ${active ? "is-active" : ""}`}
                onClick={() => handleSelectCatalog(cat.id)}
              >
                <span className="fb-switch-dot" />
                <span>{cat.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* TOP HEADER BAR */}
        <header className="fb-header">
          <div className="fb-header-left">
            <div className="fb-code-badge">{activeCatalog.code}</div>
            <h2 id="fb-title" className="fb-title">
              {activeCatalog.title}
            </h2>
            <p className="fb-subtitle">{activeCatalog.subtitle}</p>
          </div>

          <div className="fb-header-right">
            <div className="fb-telemetry">
              <div>
                <strong>{totalSpreads}</strong>
                <span>SPREADS</span>
              </div>
              <div>
                <strong>{totalPages}</strong>
                <span>PAGES</span>
              </div>
              <div>
                <strong>{chapters.length}</strong>
                <span>CHAPTERS</span>
              </div>
            </div>

            <div className="fb-search-box">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ASTM, HS-25, culverts, silos..."
                aria-label="Search inside catalog"
              />
              {searchResults.length > 0 && (
                <div className="fb-search-results">
                  {searchResults.map((res) => (
                    <button
                      key={res.page}
                      type="button"
                      onClick={() => {
                        triggerFlip(res.page, res.page >= currentPage ? "next" : "prev");
                        setSearchQuery("");
                      }}
                    >
                      <span className="fb-sr-pg">P.{res.page}</span>
                      <span className="fb-sr-txt">
                        {res.title || res.sheetTitle || res.heading || res.spineLabel}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* BOOK STAGE + RIGHT CHAPTER INDEX TABS */}
        <div
          className="fb-stage-row"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (dx < -45) handleNext();
            if (dx > 45) handlePrev();
            touchStartX.current = null;
          }}
        >
          <div
            className={`fb-book ${viewMode === "1page" ? "fb-book--single" : ""} ${
              zoomed ? "fb-book--zoom" : ""
            } ${flipState ? `is-flipping is-flip-${flipState.dir}` : ""}`}
          >
            {/* Left / Single Page */}
            <div
              className="fb-slot fb-slot--left fb-clickable-page"
              onClick={(e) => handlePageClick(e, "left")}
            >
              <CatalogPageView
                pageData={flipState ? flipState.underLeft : leftPage}
                chapters={chapters}
                catalogId={activeCatalogId}
                onOpenSpecModal={setModalProductId}
              />
              {viewMode === "2page" && <span className="fb-corner-curl fb-corner-curl--left" aria-hidden="true" />}
              <button
                type="button"
                className="fb-edge-nav fb-edge-nav--prev"
                onClick={handlePrev}
                aria-label="Previous spread"
              />
            </div>

            {viewMode === "2page" && <div className="fb-spine" aria-hidden="true" />}

            {/* Right Page */}
            {viewMode === "2page" && (flipState ? flipState.underRight : rightPage) && (
              <div
                className="fb-slot fb-slot--right fb-clickable-page"
                onClick={(e) => handlePageClick(e, "right")}
              >
                <CatalogPageView
                  pageData={flipState ? flipState.underRight : rightPage}
                  chapters={chapters}
                  catalogId={activeCatalogId}
                  onOpenSpecModal={setModalProductId}
                />
                <span className="fb-corner-curl fb-corner-curl--right" aria-hidden="true" />
                <button
                  type="button"
                  className="fb-edge-nav fb-edge-nav--next"
                  onClick={handleNext}
                  aria-label="Next spread"
                />
              </div>
            )}

            {/* 3D Turning Page Leaf */}
            {flipState && (
              <div
                className={`fb-turning-sheet fb-turning-sheet--${flipState.dir} ${
                  viewMode === "1page" ? "fb-turning-sheet--single" : ""
                }`}
                aria-hidden="true"
              >
                <div className="fb-leaf-face fb-leaf-front">
                  <CatalogPageView
                    pageData={flipState.frontPage}
                    chapters={chapters}
                    catalogId={activeCatalogId}
                    onOpenSpecModal={() => {}}
                  />
                  <div className="fb-leaf-shade" />
                </div>
                <div className="fb-leaf-face fb-leaf-back">
                  <CatalogPageView
                    pageData={flipState.backPage}
                    chapters={chapters}
                    catalogId={activeCatalogId}
                    onOpenSpecModal={() => {}}
                  />
                  <div className="fb-leaf-shade" />
                </div>
              </div>
            )}
          </div>

          <nav className="fb-tabs" aria-label="Catalog Chapters">
            {chapters.map((ch) => {
              const active = ch.id === activeChapterId;
              return (
                <button
                  key={ch.id}
                  type="button"
                  className={`fb-tab ${active ? "is-active" : ""}`}
                  style={{ "--tab-color": ch.color }}
                  onClick={() => triggerFlip(ch.page, ch.page >= currentPage ? "next" : "prev")}
                  title={`${ch.label} (Page ${ch.page})`}
                >
                  <span className="fb-tab-code">{ch.code}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* CONTROL DOCK */}
        <div className="fb-toolbar">
          <div className="fb-tb-group">
            <button type="button" className="fb-tb-btn" onClick={handlePrev} aria-label="Previous">
              ‹
            </button>
            <button
              type="button"
              className={`fb-tb-btn ${isPlaying ? "is-on" : ""}`}
              onClick={() => setIsPlaying((p) => !p)}
            >
              {isPlaying ? "❚❚ Playing" : "▶ Auto-Flip"}
            </button>
            <button type="button" className="fb-tb-btn" onClick={handleNext} aria-label="Next">
              ›
            </button>
            <span className="fb-page-readout">
              {viewMode === "2page" && rightPageNum
                ? `Pages ${leftPageNum}–${rightPageNum} / ${totalPages}`
                : `Page ${leftPageNum} / ${totalPages}`}
            </span>
          </div>

          <div className="fb-tb-group">
            <button
              type="button"
              className="fb-tb-btn"
              onClick={() => setViewMode((m) => (m === "2page" ? "1page" : "2page"))}
            >
              {viewMode === "2page" ? "1 Page" : "2 Page"}
            </button>
            <button
              type="button"
              className={`fb-tb-btn ${zoomed ? "is-on" : ""}`}
              onClick={() => setZoomed((z) => !z)}
            >
              {zoomed ? "Zoom 100%" : "Zoom 112%"}
            </button>
            <button type="button" className="fb-tb-btn" onClick={handleShare}>
              Share
            </button>
            <button type="button" className="fb-tb-btn" onClick={() => window.print()}>
              Print / PDF
            </button>
            <button
              type="button"
              className={`fb-tb-btn ${soundOn ? "is-on" : ""}`}
              onClick={() => setSoundOn((s) => !s)}
            >
              {soundOn ? "🔊 Sound" : "🔇 Muted"}
            </button>
            <button type="button" className="fb-tb-btn" onClick={toggleFullscreen}>
              {isFullscreen ? "✕ Exit" : "⛶ Fullscreen"}
            </button>
          </div>
        </div>

        {/* THUMBNAIL STRIP */}
        <div className="fb-thumb-bar">
          <div className="fb-thumbs-scroll">
            {pages.map((p) => {
              const ch = chapters.find((c) => c.id === p.chapterId);
              const isActive = p.page === leftPageNum || p.page === rightPageNum;
              return (
                <button
                  key={p.page}
                  type="button"
                  className={`fb-thumb ${isActive ? "is-active" : ""}`}
                  onClick={() => triggerFlip(p.page, p.page >= currentPage ? "next" : "prev")}
                >
                  <span className="fb-thumb-bar-top" style={{ background: ch?.color }} />
                  <span className="fb-thumb-title">{p.title || p.sheetTitle || p.heading || ch?.label}</span>
                  <span className="fb-thumb-num">{p.page}</span>
                </button>
              );
            })}
          </div>

          <form className="fb-goto" onSubmit={handleGoSubmit}>
            <label htmlFor="fb-goto-input">GO TO</label>
            <div className="fb-goto-row">
              <input
                id="fb-goto-input"
                type="number"
                min={1}
                max={totalPages}
                placeholder={`1–${totalPages}`}
                value={goInput}
                onChange={(e) => setGoInput(e.target.value)}
              />
              <button type="submit">Go</button>
            </div>
          </form>
        </div>

        {toast && <div className="fb-toast">{toast}</div>}
      </div>

      {/* QUICK DATASHEET MODAL */}
      {modalProduct && (
        <div
          className="fb-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalProductId(null)}
        >
          <div className="fb-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="fb-modal-close"
              onClick={() => setModalProductId(null)}
              aria-label="Close datasheet"
            >
              ✕
            </button>
            <div className="fb-modal-grid">
              <img src={modalProduct.img} alt={modalProduct.name} />
              <div>
                <span className="fb-kicker">{modalProduct.brand}</span>
                <h3>{modalProduct.name}</h3>
                <p className="fb-modal-price">
                  ${modalProduct.price.toLocaleString("en-US")} / {modalProduct.unit} •{" "}
                  <span>{modalProduct.stock}</span>
                </p>
                <dl className="fb-modal-specs">
                  <div>
                    <dt>Size</dt>
                    <dd>{modalProduct.size}</dd>
                  </div>
                  <div>
                    <dt>Standard</dt>
                    <dd>{modalProduct.std}</dd>
                  </div>
                  <div>
                    <dt>Weight</dt>
                    <dd>{modalProduct.weight?.toLocaleString("en-US")} lbs</dd>
                  </div>
                  <div>
                    <dt>Lead Time</dt>
                    <dd>{modalProduct.lead}</dd>
                  </div>
                  <div>
                    <dt>Origin</dt>
                    <dd>{modalProduct.plant}</dd>
                  </div>
                </dl>
                <div className="fb-sc-actions">
                  <Link className="fb-page-btn fb-page-btn--primary" to={`/product/${modalProduct.id}`}>
                    Open Full Product Page →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
