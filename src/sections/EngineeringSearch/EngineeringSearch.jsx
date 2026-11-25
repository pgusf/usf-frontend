import { useState } from "react";
import Link from "../../components/AppLink";
import { specGroups } from "../../data/homeData";

export default function EngineeringSearch() {
  const [g, setG] = useState(0);
  const [picked, setPicked] = useState([]);
  const toggle = (f) => setPicked((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]));
  const href = `/category/all${picked.length ? `?spec=${encodeURIComponent(picked.join(","))}` : ""}`;
  return (
    <section className="hx-sec hx-sec--paper" aria-labelledby="es-t">
      <div className="hx-wrap">
        <div className="hx-head">
          <h2 id="es-t" className="hx-h2">Search by engineering code, verified to the jurisdiction.</h2>
          <p className="hx-sub">Filter precast by load rating, laid height, clear span and invert, and by compliance with ASTM, AASHTO, PCI and state DOT standards.</p>
        </div>
        <div className="es plate">
          <ul className="es-groups">
            {specGroups.map((x, k) => (
              <li key={x.g}>
                <button className={g === k ? "on" : ""} onClick={() => setG(k)}>
                  {x.g}<em>{x.f.filter((f) => picked.includes(f)).length || ""}</em>
                </button>
              </li>
            ))}
          </ul>
          <div className="es-main">
            <p className="es-label">{specGroups[g].g}</p>
            <div className="es-chips">
              {specGroups[g].f.map((f) => (
                <button key={f} aria-pressed={picked.includes(f)} className={picked.includes(f) ? "on" : ""} onClick={() => toggle(f)}>{f}</button>
              ))}
            </div>
            <div className="es-bar">
              <p>{picked.length ? picked.join("  +  ") : "Pick any criteria to build a search"}</p>
              <div>
                {picked.length > 0 && <button className="hx-link es-clear" onClick={() => setPicked([])}>Clear</button>}
                <Link className="hx-btn" to={href}>Search {picked.length || "all"} {picked.length === 1 ? "filter" : "filters"}</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
