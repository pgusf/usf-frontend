import Link from "../../components/AppLink";
import Icon from "../../components/Icon";
import { paths } from "../../data/homeData";

export default function GetStarted() {
  return (
    <section className="hx-sec hx-sec--dark gs" aria-labelledby="gs-t">
      <div className="hx-wrap">
        <div className="hx-head">
          <h2 id="gs-t" className="hx-h2">Four ways in. Pick the job on your desk today.</h2>
          <p className="hx-sub">Free to apply. We help you get your first listings live, with the drawings and video that make buyers act.</p>
        </div>
        <div className="gs-paths">
          {paths.map((p) => (
            <Link key={p.t} to={p.to} className="gs-path">
              <h3>{p.t}</h3><p>{p.d}</p>
              <span>{p.cta} <Icon name="arrow" size={16} /></span>
            </Link>
          ))}
        </div>
        <div className="gs-contact">
          <div><small>Headquarters</small><p>105 Maxess Road, Melville, NY 11747</p></div>
          <div><small>Phone</small><p><a href="tel:6314581111">631 458 1111</a> · <a href="tel:5162521111">516 252 1111</a></p></div>
          <div><small>Email</small><p><a href="mailto:sales@usfoundries.com">sales@usfoundries.com</a></p></div>
        </div>
      </div>
    </section>
  );
}
