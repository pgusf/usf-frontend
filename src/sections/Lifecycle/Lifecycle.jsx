import { useEffect, useState } from "react";
import { life } from "../../data/homeData";

export default function Lifecycle() {
  const [i, setI] = useState(2);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % life.length), 3200);
    return () => clearInterval(t);
  }, [hold]);
  const s = life[i];
  return (
    <section className="hx-sec hx-sec--dark" aria-labelledby="lc-t">
      <div className="hx-wrap">
        <div className="hx-head">
          <h2 id="lc-t" className="hx-h2">One mold. Its whole life on one record.</h2>
          <p className="hx-sub">Manufactured, sold, poured 1,250 times, inspected, appraised, auctioned, bought again. Nobody in this industry keeps that history, which is why it is worth keeping.</p>
        </div>
        <div className="lc" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          <ol className="lc-rail">
            {life.map((x, k) => (
              <li key={x.t} className={k < i ? "done" : k === i ? "now" : ""}>
                <button onClick={() => { setI(k); setHold(true); }} aria-current={k === i}>
                  <span className="lc-dot" /><span className="lc-t">{x.t}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="lc-plate" aria-live="polite">
            <dl>
              <div><dt>Asset</dt><dd>PX-0021</dd></div>
              <div><dt>Serial</dt><dd>88421</dd></div>
              <div><dt>Type</dt><dd>3ft galley mould</dd></div>
              <div><dt>Stage</dt><dd>{i + 1} of {life.length}</dd></div>
            </dl>
            <h3 key={s.t}>{s.t}</h3>
            <p key={s.d}>{s.d}</p>
            <small>Type mark, serial, erection mark and production mark are kept as four separate identifiers, never merged.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
