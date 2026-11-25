import Link from "../../components/AppLink";
import Icon from "../../components/Icon";
import { services } from "../../data/homeData";

export default function Services() {
  return (
    <section className="hx-sec" aria-labelledby="sv-t">
      <div className="hx-wrap sv">
        <div className="sv-side">
          <h2 id="sv-t" className="hx-h2">Our own engineers, when the marketplace is not the answer.</h2>
          <p className="hx-sub">Send specs, engineering data or shop drawings and get a quick estimate. Routed to our team, to matched vendors, or both.</p>
          <Link className="hx-btn" to="/services/custom-orders">Request pricing</Link>
          <aside className="sv-note">
            <strong>Neutrality policy</strong>
            <p>We sell services and host vendors who sell the same ones. First-party offers carry a badge, never get a search boost, and vendor RFQ data is never used to compete with them.</p>
          </aside>
        </div>
        <ul className="sv-list">
          {services.map((s) => (
            <li key={s.t}>
              <Link to="/services/custom-orders">
                <h3>{s.t}</h3><p>{s.d}</p><Icon name="arrow" size={20} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
