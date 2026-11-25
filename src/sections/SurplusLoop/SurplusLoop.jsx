import Link from "../../components/AppLink";
import useInView from "../../components/useInView";
import { loop } from "../../data/homeData";

export default function SurplusLoop() {
  const [ref, live] = useInView(0.3);
  return (
    <section className="hx-sec" aria-labelledby="sl-t">
      <div className="hx-wrap sl">
        <div className="sl-copy">
          <h2 id="sl-t" className="hx-h2">Move your dead assets into real cash.</h2>
          <p className="hx-sub">Overruns, cancelled-spec units, idle molds and parked machines. Post them with a real-time video and they are matched to live buyer requests within freight distance. Buyers post requests with video too, so both sides see the real unit and the real job before anyone picks up the phone.</p>
          <div className="sl-cta">
            <Link className="hx-btn" to="/sell">Post your surplus</Link>
            <Link className="hx-btn hx-btn--ghost" to="/rfq/new">Post a request</Link>
          </div>
        </div>
        <ol ref={ref} className={`sl-steps${live ? " live" : ""}`}>
          {loop.map((s, k) => (
            <li key={s.t} style={{ "--i": k }}>
              <span className="sl-node" aria-hidden="true">{k + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
