import { useState } from "react";
import Link from "../../components/AppLink";
import { channels } from "../../data/homeData";

export default function Channels() {
  const [i, setI] = useState(0);
  const c = channels[i];
  return (
    <section className="hx-sec hx-sec--dark" aria-labelledby="ch-t">
      <div className="hx-wrap">
        <div className="hx-head">
          <h2 id="ch-t" className="hx-h2">Thirteen ways to move precast.</h2>
          <p className="hx-sub">Unverified vendors, PDF-only specs and three-week delays slow every job. Choose how you want to deal and see what changes hands.</p>
        </div>
        <div className="ch">
          <ul className="ch-list" role="tablist" aria-label="Ways to deal">
            {channels.map((x, k) => (
              <li key={x.n}>
                <button role="tab" aria-selected={i === k} className={i === k ? "on" : ""}
                  onClick={() => setI(k)} onMouseEnter={() => setI(k)} onFocus={() => setI(k)}>
                  <b>{x.n}</b><span>{x.tag}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="ch-panel" role="tabpanel" key={c.n}>
            <h3>{c.n}</h3>
            <p className="ch-tag">{c.tag}</p>
            <div className="ch-docket">
              <div><small>You bring</small><strong>{c.give}</strong></div>
              <div className="ch-flow" aria-hidden="true"><i /><i /><i /></div>
              <div><small>You get</small><strong>{c.get}</strong></div>
            </div>
            <Link className="hx-btn" to={c.to}>Go to {c.n}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
