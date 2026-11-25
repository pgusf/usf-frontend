import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Link from "../../components/AppLink";
import Icon from "../../components/Icon";
import PrecastScene from "./PrecastScene";
import { heroTabs, heroChips, heroStats, standards } from "../../data/homeData";

export default function Hero() {
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const [q, setQ] = useState("");
  const rig = useRef(null);

  // Pointer tilt for the 3D scene (skipped when the user prefers reduced motion).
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
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  const go = (term) => navigate(`/category/${heroTabs[tab].slug}${term ? `?q=${encodeURIComponent(term)}` : ""}`);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hx-wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker hero-in" style={{ "--i": 0 }}>United States Foundries &amp; Precast Engineering Group</p>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-in" style={{ "--i": 1 }}>United States Foundries.</span>
            <span className="hero-line2 hero-in" data-text="Precision Tooling & Molds." style={{ "--i": 2 }}>Precision Tooling &amp; Molds.</span>
          </h1>
          <p className="hero-lead hero-in" style={{ "--i": 3 }}>
            High-cycle heavy-gauge steel formworks, collapsible cores, precision municipal casting dies, and 50-state PE stamped engineering with USF verified plants across North America.
          </p>

          <form className="hsearch hero-in" style={{ "--i": 4 }} onSubmit={(e) => { e.preventDefault(); go(q.trim()); }} role="search">
            <div className="hsearch-tabs" role="tablist" aria-label="Search in">
              {heroTabs.map((t, i) => (
                <button key={t.label} type="button" role="tab" aria-selected={tab === i}
                  className={tab === i ? "on" : ""} onClick={() => setTab(i)}>{t.label}</button>
              ))}
            </div>
            <div className="hsearch-row">
              <Icon name="search" size={20} />
              <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search precast"
                placeholder="Search size, load rating, ASTM spec or product" />
              <button className="hx-btn" type="submit">Search</button>
            </div>
          </form>

          <div className="hero-chips hero-in" style={{ "--i": 5 }}>
            <span>Popular</span>
            {heroChips.map((c) => (<button key={c} type="button" onClick={() => go(c)}>{c}</button>))}
          </div>

          <div className="hero-cta hero-in" style={{ "--i": 6 }}>
            <Link className="hx-btn hx-btn--light" to="/category/all">Shop all products</Link>
            <Link className="hx-link" to="#">Get a quick estimate <Icon name="arrow" size={16} /></Link>
          </div>
        </div>
        <PrecastScene rigRef={rig} />
      </div>

      <div className="hx-wrap">
        <dl className="hero-stats">
          {heroStats.map((s) => (<div key={s.l}><dt>{s.n}</dt><dd>{s.l}</dd></div>))}
        </dl>
      </div>

      <div className="hero-strip" aria-label="Standards covered">
        <div className="hero-strip-track">
          {[...standards, ...standards].map((s, i) => (<span key={i} aria-hidden={i >= standards.length}>{s}</span>))}
        </div>
      </div>
    </section>
  );
}
