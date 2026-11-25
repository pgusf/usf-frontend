import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import Link from "../components/AppLink";
import Icon from "../components/Icon";
import ProductArt from "../components/ProductArt";
import ProductCard from "../components/ProductCard";
import Carousel from "../components/Carousel";
import NotFound from "./NotFound";
import { addToCart, markViewed, useStore } from "../components/store";
import { byId, catOf, products, specs, money, lbs } from "../data/products";

const VIEWS = [["iso", "Front view"], ["site", "Installed in ground"], ["draw", "Shop drawing"], ["detail", "Detail"], ["back", "Rear view"], ["studio", "Studio"]];
const TABS = [["specs", "Specifications"], ["details", "Product Details"], ["docs", "Drawings & Documents"], ["series", "Products in this series"], ["projects", "Customer Projects"], ["qa", "Q&A"]];

export default function ProductDetail() {
  const { id } = useParams();
  const p = byId[id];
  return p ? <Detail key={id} p={p} /> : <NotFound />;
}

function Detail({ p }) {
  const c = catOf(p.cat);
  const { recent } = useStore();
  const [qty, setQty] = useState(1);
  const [spare, setSpare] = useState(false);
  const [mode, setMode] = useState("ship");
  const [fav, setFav] = useState(false);
  const [all, setAll] = useState(false);
  const [lb, setLb] = useState(null);
  const [calc, setCalc] = useState(false);
  const [run, setRun] = useState("");
  const [specsOpen, setSpecsOpen] = useState(true);
  const [stuck, setStuck] = useState(false);
  const [tab, setTab] = useState("specs");
  const [toast, setToast] = useState("");
  const sentinel = useRef(null);

  useEffect(() => { document.title = `${p.name} | United States Foundries (USF)`; markViewed(p.id); }, [p]);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setStuck(sentinel.current.getBoundingClientRect().top <= 64);
        let cur = "specs";
        TABS.forEach(([k]) => { const el = document.getElementById(k); if (el && el.getBoundingClientRect().top <= 150) cur = k; });
        setTab(cur);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => {
    if (lb === null) return undefined;
    const n = all ? 6 : 4;
    const k = (e) => { if (e.key === "Escape") setLb(null); if (e.key === "ArrowRight") setLb((i) => (i + 1) % n); if (e.key === "ArrowLeft") setLb((i) => (i + n - 1) % n); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [lb, all]);

  const eff = spare ? Math.ceil(qty * 1.1) : qty;
  const subtotal = eff * p.price;
  const unitFt = p.L / 12;
  const add = () => { addToCart(p.id, eff); setToast(`${eff} × added to cart`); setTimeout(() => setToast(""), 2400); };
  const go = (k) => document.getElementById(k)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const copy = () => { navigator.clipboard?.writeText(window.location.href); setToast("Link copied"); setTimeout(() => setToast(""), 2000); };
  const same = products.filter((x) => x.cat === p.cat && x.id !== p.id);
  const rec = products.filter((x) => x.id !== p.id).sort((a, b) => (a.cat === p.cat ? -1 : 1) - (b.cat === p.cat ? -1 : 1));
  const seen = recent.filter((x) => x !== p.id).map((x) => byId[x]).filter(Boolean);
  const shown = VIEWS.slice(0, all ? 6 : 4);

  const stepper = (cls) => (
    <div className={`step ${cls || ""}`}>
      <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity"><span className="minus" /></button>
      <input type="number" min="1" value={qty} onChange={(e) => setQty(Math.max(1, +e.target.value || 1))} aria-label="Quantity" />
      <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity"><Icon name="plus" size={20} /></button>
    </div>
  );

  return (
    <main className="hx shop pd">
      <div className="hx-wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><Icon name="right" size={12} /><Link to="/category/all">Shop</Link><Icon name="right" size={12} /><Link to={`/category/${c.slug}`}>{c.name}</Link><Icon name="right" size={12} /><span>{p.size}</span></nav>

        <div className="pd-top">
          <div className="pd-gal">
            <div className="pd-grid">
              {shown.map(([v, l], i) => (
                <button key={v} className="pd-shot" onClick={() => setLb(i)} aria-label={`Open ${l}`}>
                  {p.img && i === 0 ? <img src={p.img} alt={p.name} /> : <ProductArt type={p.art} view={v} label={p.size} />}
                  <span>{l}</span>
                </button>
              ))}
            </div>
            <div className="pd-acts"><button className="pd-btn" onClick={() => setLb(0)}><Icon name="box" size={20} /> See in my yard</button><button className="pd-btn" onClick={() => setAll((v) => !v)}>{all ? "View less images" : "View all images"}</button></div>
          </div>

          <div className="pd-info">
            <div className="pd-brandrow"><span>{p.brand}</span>
              <button className={`pd-fav${fav ? " on" : ""}`} onClick={() => setFav((v) => !v)} aria-pressed={fav} aria-label="Add to my projects"><Icon name="heart" size={28} /></button></div>
            <h1>{p.name}</h1>
            <div className="pd-sizerow"><p><span>Size:</span> {p.size}</p><button className="ulink" onClick={() => go("specs")}>View Specifications</button></div>
            <p className="pd-price"><b>{money(p.price)}</b> <span>/ {p.unit}</span><em>{lbs(p.weight)} each</em></p>

            <div className="pd-offer"><span>NET 30</span><p>terms for verified contractors on orders over $5,000 when you open a United States Foundries (USF) commercial account.<br /><small>See if you qualify with no impact to your credit. <Link to="#" className="ulink">Check now</Link></small></p></div>
            <p className="pd-sku"><span>SKU:</span> {p.id.toUpperCase()}</p>
            <p className="pd-sku pd-line"><span>Size:</span> {p.size}</p>

            <div className="pd-buy">
              <div className="pd-calc">
                <p>How many do you need?</p>
                <button className="ulink" onClick={() => setCalc((v) => !v)} aria-expanded={calc}>Calculate quantity <Icon name="down" size={14} /></button>
              </div>
              {calc && (
                <div className="pd-calcbox">
                  {c.run ? (<><label>Length of run (ft)<input type="number" min="0" value={run} onChange={(e) => setRun(e.target.value)} placeholder="Enter feet" /></label>
                    <p>{run ? `${Math.ceil(run / unitFt)} units at ${unitFt.toFixed(0)} ft each` : `Each unit covers ${unitFt.toFixed(0)} ft`}</p>
                    <button className="hx-btn hx-btn--ghost" disabled={!run} onClick={() => { setQty(Math.ceil(run / unitFt)); setCalc(false); }}>Use this quantity</button></>)
                    : <p>This product is ordered per structure. Count the structures on your plan and enter the number below.</p>}
                </div>
              )}
              <p className="pd-lab">Quantity ({p.unit === "set" ? "sets" : "units"})</p>
              <div className="pd-qtyrow">{stepper()}<div><b>{money(p.price)} / {p.unit}</b><small>{lbs(p.weight)} each | ships from {p.plant}</small></div></div>
              <label className="pd-check"><input type="checkbox" checked={spare} onChange={(e) => setSpare(e.target.checked)} /><i><Icon name="check" size={14} /></i>
                <span>Add 10% spares for damage and fit-up{spare && ` (${eff} total)`}</span></label>
              <div className="pd-sub"><span>Subtotal</span><b>{money(subtotal)}</b></div>
              <p className="pd-pay">Freight is quoted at checkout from {p.plant}. <Link to="#" className="ulink">Learn more</Link></p>
            </div>

            <div className="pd-modes" role="radiogroup" aria-label="Fulfilment">
              {[["ship", "truck", "Delivered to site", `${p.lead}, crane unloading available`], ["pickup", "box", `Pick up at ${p.plant.split(",")[0]}`, "Free plant-gate pickup"]].map(([k, ic, t, d]) => (
                <button key={k} role="radio" aria-checked={mode === k} className={mode === k ? "on" : ""} onClick={() => setMode(k)}>
                  <Icon name={ic} size={22} /><b>{t}</b><small>{d}</small><i><Icon name="check" size={16} /></i>
                </button>
              ))}
            </div>
            <button className="pd-cta" onClick={add}><Icon name="cart" size={22} /> Add to cart</button>
            <p className="pd-ret"><b>FREE</b> plant inspection before loading. Some exclusions apply. <Link to="#" className="ulink">Read terms</Link></p>
            <div className="pd-util">
              <button onClick={() => setFav((v) => !v)}><Icon name="heart" size={22} /> <span>Add To My Projects</span></button>
              <button onClick={() => window.print()}><Icon name="print" size={22} /> <span>Print</span></button>
              <button onClick={copy}><Icon name="link" size={22} /> <span>Copy Link</span></button>
            </div>
          </div>
        </div>

        <section className="pd-rail" aria-labelledby="rec-t">
          <h2 id="rec-t" className="sec-t">Recommended for you</h2>
          <Carousel label="Recommended products">{rec.slice(0, 8).map((x) => <div className="car-item" key={x.id}><ProductCard p={x} /></div>)}</Carousel>
        </section>
      </div>

      <div ref={sentinel} />
      <div className={`pd-tabs${stuck ? " stuck" : ""}`}>
        <div className="hx-wrap pd-tabs-in">
          <div className="pd-mini">
            <span className="pd-mini-art"><ProductArt type={p.art} label={p.size} /></span>
            <span className="pd-mini-t"><b>{p.name}</b><small>{p.brand}</small></span>
            <span className="pd-mini-sub">Subtotal <b>{money(subtotal)}</b></span>
            {stepper("sm")}
            <button className="pd-cta sm" onClick={add}><Icon name="cart" size={18} /> Add to cart</button>
          </div>
          <nav aria-label="Product sections">
            {TABS.map(([k, l]) => (<button key={k} className={tab === k ? "on" : ""} aria-current={tab === k} onClick={() => go(k)}>{l}</button>))}
            <button className="pd-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><Icon name="up" size={14} /><small>Top</small></button>
          </nav>
        </div>
      </div>

      <div className="hx-wrap pd-sections">
        <section id="specs" className="pd-sec">
          <button className="pd-sec-h" aria-expanded={specsOpen} onClick={() => setSpecsOpen((v) => !v)}><h2>Specifications</h2><Icon name="down" size={20} style={{ transform: specsOpen ? "rotate(180deg)" : "none" }} /></button>
          {specsOpen && specs(p).map((g) => (
            <div key={g.g} className="spec-g"><h3>{g.g}</h3>
              <dl className="spec-grid">{g.rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>
            </div>
          ))}
        </section>

        <section id="details" className="pd-sec"><div className="pd-sec-h static"><h2>Product Details</h2></div>
          <div className="pd-prose"><p>{c.desc}</p>
            <ul>
              <li>Cast at {p.plant} in steel forms, inspected before loading.</li>
              <li>{p.cat === "molds" || p.cat === "equipment" ? "Serial plate and running video on file." : `Rated ${p.load}, built to ${p.std}.`}</li>
              <li>Shop drawing and CAD files available to download with an account.</li>
              <li>Lead time {p.lead}. Delivery or plant-gate pickup.</li>
            </ul></div></section>

        <section id="docs" className="pd-sec"><div className="pd-sec-h static"><h2>Drawings &amp; Documents</h2></div>
          <ul className="docs">{[["Shop drawing", "PDF · 1.2 MB"], ["CAD detail", "DWG · 860 KB"], ["Specification sheet", "PDF · 320 KB"], ["Installation guide", "PDF · 2.1 MB"]].map(([t, m]) => (
            <li key={t}><div><b>{t}</b><small>{p.id.toUpperCase()} · {m}</small></div><Link to="#" className="hx-btn hx-btn--ghost"><Icon name="download" size={16} /> Download</Link></li>))}</ul></section>

        <section id="series" className="pd-sec"><div className="pd-sec-h static"><h2>Products in this series</h2></div>
          {same.length ? <Carousel label="Products in this series">{same.map((x) => <div className="car-item" key={x.id}><ProductCard p={x} /></div>)}</Carousel> : <p className="muted">This is the only product in its series right now.</p>}</section>

        <section id="projects" className="pd-sec"><div className="pd-sec-h static"><h2>Customer Projects</h2></div>
          <div className="proj">{[["Storm sewer replacement", "Columbus, OH", "Municipal"], ["Warehouse site drainage", "Albany, NY", "Commercial"], ["Utility corridor upgrade", "Pittsburgh, PA", "Utility"]].map(([t, l, k]) => (
            <article key={t}><span>{k}</span><h3>{t}</h3><p>{l}</p></article>))}</div>
          <p className="muted">Sample projects shown. Connect your project data to replace these.</p></section>

        <section id="qa" className="pd-sec"><div className="pd-sec-h static"><h2>Q&amp;A</h2></div>
          <div className="qa">{[["Can this be delivered with a crane?", "Yes. Choose Delivered to site and add crane unloading on the quote."], ["Can I get it in a different size?", "Custom sizes are cast to order. Send your drawing and we route it to a matched plant."]].map(([q, a]) => (
            <div key={q}><h3>{q}</h3><p>{a}</p></div>))}</div>
          <Link to="#" className="hx-btn hx-btn--ghost">Ask a question</Link></section>

        <section className="pd-rail" aria-labelledby="like-t"><h2 id="like-t" className="sec-t">You may also like</h2>
          <Carousel label="You may also like">{rec.slice(0, 8).reverse().map((x) => <div className="car-item" key={x.id}><ProductCard p={x} /></div>)}</Carousel></section>

        {seen.length > 0 && <section className="pd-rail" aria-labelledby="rv-t"><h2 id="rv-t" className="sec-t">Recently viewed</h2>
          <div className="rv">{seen.slice(0, 4).map((x) => <ProductCard key={x.id} p={x} />)}</div></section>}
      </div>

      {lb !== null && (
        <div className="lb" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={() => setLb(null)}>
          <button className="lb-x" onClick={() => setLb(null)} aria-label="Close"><Icon name="close" size={26} /></button>
          <button className="lb-n prev" onClick={(e) => { e.stopPropagation(); setLb((lb + shown.length - 1) % shown.length); }} aria-label="Previous"><Icon name="left" size={24} /></button>
          <div className="lb-img" onClick={(e) => e.stopPropagation()}>{p.img && lb === 0 ? <img src={p.img} alt={p.name} style={{ maxWidth: "100%", maxHeight: "75vh", objectFit: "contain" }} /> : <ProductArt type={p.art} view={shown[lb][0]} label={p.size} />}<p>{p.name} · {shown[lb][1]}</p></div>
          <button className="lb-n next" onClick={(e) => { e.stopPropagation(); setLb((lb + 1) % shown.length); }} aria-label="Next"><Icon name="right" size={24} /></button>
        </div>
      )}
      <div className={`toast${toast ? " on" : ""}`} role="status">{toast}</div>
    </main>
  );
}
