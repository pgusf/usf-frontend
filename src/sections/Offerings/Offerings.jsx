import Link from "../../components/AppLink";
import Icon from "../../components/Icon";
import { offerings } from "../../data/homeData";

export default function Offerings() {
  return (
    <section className="hx-sec" aria-labelledby="off-t">
      <div className="hx-wrap">
        <div className="hx-head">
          <h2 id="off-t" className="hx-h2">Products, plant, molds and drawings in one catalogue.</h2>
          <p className="hx-sub">United States Foundries (USF) equips producers, contractors and DOT agencies across North America with heavy-duty tooling and certified PE engineering. Direct foundry supply, faster turnaround, and verified plant capacity.</p>
        </div>
        <div className="off">
          {offerings.map((o) => (
            <Link key={o.t} to={o.to} className="off-item">
              <span className="off-stat">{o.stat}</span>
              <h3>{o.t}</h3>
              <p>{o.d}</p>
              <span className="off-cta">{o.cta} <Icon name="arrow" size={16} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
