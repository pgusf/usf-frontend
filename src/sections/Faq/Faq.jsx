import { useState } from "react";
import Link from "../../components/AppLink";
import Icon from "../../components/Icon";
import { faqs } from "../../data/homeData";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="hx-sec" aria-labelledby="fq-t">
      <div className="hx-wrap fq">
        <div className="fq-side">
          <h2 id="fq-t" className="hx-h2">What people ask before they list.</h2>
          <p className="hx-sub">Talk to the desk. A precast person answers, not a ticket queue.</p>
          <div className="sl-cta">
            <Link className="hx-btn" to="/contact">Talk to us</Link>
            <Link className="hx-btn hx-btn--ghost" to="/help">Help center</Link>
          </div>
        </div>
        <div className="fq-list">
          {faqs.map((f, k) => (
            <div key={f.q} className={`fq-item${open === k ? " open" : ""}`}>
              <h3>
                <button aria-expanded={open === k} aria-controls={`fq-${k}`} onClick={() => setOpen(open === k ? -1 : k)}>
                  {f.q}<Icon name="plus" size={20} />
                </button>
              </h3>
              <div className="fq-a" id={`fq-${k}`} role="region"><p>{f.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
