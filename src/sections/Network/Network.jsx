import Link from "../../components/AppLink";
import Icon from "../../components/Icon";
import { roles } from "../../data/homeData";

const mono = (n) => n.split(/[\s&]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export default function Network() {
  const track = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--cx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--cy", `${e.clientY - r.top}px`);
  };
  return (
    <section className="hx-sec hx-sec--paper" aria-labelledby="net-t">
      <div className="hx-wrap">
        <div className="hx-head">
          <h2 id="net-t" className="hx-h2">Every party a precast job touches.</h2>
          <p className="hx-sub">Twelve engineering and production roles, one unified USF foundry network. Select your discipline to connect directly.</p>
        </div>
        <div className="net-grid">
          {roles.map((r) => (
            <Link key={r.n} to={r.to} className="net-cell" onPointerMove={track}>
              <span className="net-mark">{mono(r.n)}</span>
              <h3>{r.n}</h3>
              <p>{r.d}</p>
              <Icon name="arrow" size={18} className="net-arrow" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
