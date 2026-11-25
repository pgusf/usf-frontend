import Link from "../../components/AppLink";
import { community, jobs } from "../../data/homeData";

const Col = ({ title, lead, items, to, cta }) => (
  <div className="cm-col plate">
    <h3>{title}</h3>
    <p className="cm-lead">{lead}</p>
    <ul>
      {items.map((x) => (
        <li key={x.t}>
          <div><strong>{x.t}</strong>{x.b && <em>{x.b}</em>}</div>
          <p>{x.d}</p>
        </li>
      ))}
    </ul>
    <Link className="hx-btn hx-btn--ghost" to={to}>{cta}</Link>
  </div>
);

export default function Community() {
  return (
    <section className="hx-sec hx-sec--paper" aria-labelledby="cm-t">
      <div className="hx-wrap">
        <div className="hx-head">
          <h2 id="cm-t" className="hx-h2">The problems nobody has a listing for.</h2>
          <p className="hx-sub">An odd breakdown at 2am, a mold adaptation nobody has tried, a part that has not been made in fifteen years. And the workforce question that decides whether this industry has people in ten years.</p>
        </div>
        <div className="cm">
          <Col title="Community" lead="Ask, share and get answers from people who run plants." items={community} to="/community" cta="Open the forum" />
          <Col title="Jobs & talent" lead="Hiring, crew sharing and apprenticeships between plants." items={jobs} to="/jobs" cta="See the job board" />
        </div>
      </div>
    </section>
  );
}
