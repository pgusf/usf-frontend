import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import Link from "../components/AppLink";
import Icon from "../components/Icon";
import ProductCard from "../components/ProductCard";
import NotFound from "./NotFound";
import { categories, products, catOf, money } from "../data/products";

const GROUPS = [["brand", "Plant / brand"], ["load", "Load rating"], ["std", "Standard"], ["stock", "Availability"]];
const SORTS = { featured: "Featured", low: "Price: low to high", high: "Price: high to low", az: "Name: A to Z" };
const hay = (p) => `${p.name} ${p.brand} ${p.cat} ${catOf(p.cat).name} ${p.load} ${p.std} ${p.size}`.toLowerCase();

export default function CategoryList() {
  const { slug } = useParams();
  const [sp] = useSearchParams();
  const cat = catOf(slug);
  if (!cat && slug !== "all") return <NotFound />;
  return <List key={slug} slug={slug} cat={cat} q={sp.get("q") || ""} spec={sp.get("spec") || ""} />;
}

function List({ slug, cat, q, spec }) {
  const base = useMemo(() => products.filter((p) => slug === "all" || p.cat === slug), [slug]);
  const [sel, setSel] = useState({ brand: [], load: [], std: [], stock: [] });
  const [term, setTerm] = useState(q);
  const [min, setMin] = useState(""); const [max, setMax] = useState("");
  const [sort, setSort] = useState("featured");
  const [view, setView] = useState("grid");
  const [limit, setLimit] = useState(9);
  const [open, setOpen] = useState(false);
  const [shut, setShut] = useState({});

  useEffect(() => { document.title = `${cat ? cat.name : "All products"} | United States Foundries (USF)`; }, [cat]);

  const facet = (k) => { const m = {}; base.forEach((p) => { m[p[k]] = (m[p[k]] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const toggle = (k, v) => { setLimit(9); setSel((s) => ({ ...s, [k]: s[k].includes(v) ? s[k].filter((x) => x !== v) : [...s[k], v] })); };
  const specs = spec ? spec.toLowerCase().split(",") : [];

  const list = useMemo(() => {
    const words = term.toLowerCase().split(/\s+/).filter(Boolean);
    let r = base.filter((p) => {
      const h = hay(p);
      return GROUPS.every(([k]) => !sel[k].length || sel[k].includes(p[k]))
        && words.every((w) => h.includes(w))
        && (!specs.length || specs.some((s) => h.includes(s.split(" ")[0])))
        && (!min || p.price >= +min) && (!max || p.price <= +max);
    });
    if (sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "az") r = [...r].sort((a, b) => a.name.localeCompare(b.name));
    return r;
  }, [base, sel, term, min, max, sort, spec]); // eslint-disable-line react-hooks/exhaustive-deps

  const chips = [...GROUPS.flatMap(([k]) => sel[k].map((v) => ({ k, v }))), ...(min || max ? [{ k: "price", v: `${min ? money(min) : "$0"} - ${max ? money(max) : "any"}` }] : [])];
  const clear = () => { setSel({ brand: [], load: [], std: [], stock: [] }); setMin(""); setMax(""); setTerm(""); setLimit(9); };
  const title = cat ? cat.name : "All precast products";

  return (
    <main className="hx shop">
      <div className="hx-wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><Icon name="right" size={12} /><Link to="/category/all">Shop</Link>{cat && <><Icon name="right" size={12} /><span>{cat.name}</span></>}</nav>

        <div className="cl-head">
          <div>
            <h1>{title}</h1>
            <p>{cat ? cat.blurb : "Every listing from verified plants, with drawings and video on every product."}</p>
          </div>
          <label className="cl-find"><Icon name="search" size={18} /><input value={term} onChange={(e) => { setTerm(e.target.value); setLimit(9); }} placeholder={`Search in ${cat ? cat.name.toLowerCase() : "all products"}`} aria-label="Search this category" /></label>
        </div>

        <div className="cl-cats" role="tablist" aria-label="Categories">
          <Link to="/category/all" className={slug === "all" ? "on" : ""}>All</Link>
          {categories.map((c) => (<Link key={c.slug} to={`/category/${c.slug}`} className={slug === c.slug ? "on" : ""}>{c.name}</Link>))}
        </div>

        <div className="cl">
          <aside className={`flt${open ? " open" : ""}`} aria-label="Filters">
            <div className="flt-top"><strong>Filters</strong><button onClick={() => setOpen(false)} aria-label="Close filters"><Icon name="close" size={20} /></button></div>
            {GROUPS.map(([k, label]) => {
              const f = facet(k);
              if (f.length < 2) return null;
              return (
                <fieldset key={k} className={shut[k] ? "shut" : ""}>
                  <legend><button type="button" aria-expanded={!shut[k]} onClick={() => setShut((s) => ({ ...s, [k]: !s[k] }))}>{label}<Icon name="down" size={16} /></button></legend>
                  <div className="flt-opts">
                    {f.map(([v, n]) => (
                      <label key={v} className="chk"><input type="checkbox" checked={sel[k].includes(v)} onChange={() => toggle(k, v)} /><i><Icon name="check" size={12} /></i><span>{v}</span><em>{n}</em></label>
                    ))}
                  </div>
                </fieldset>
              );
            })}
            <fieldset className={shut.price ? "shut" : ""}>
              <legend><button type="button" aria-expanded={!shut.price} onClick={() => setShut((s) => ({ ...s, price: !s.price }))}>Price<Icon name="down" size={16} /></button></legend>
              <div className="flt-opts flt-price">
                <input type="number" min="0" placeholder="Min $" value={min} onChange={(e) => setMin(e.target.value)} aria-label="Minimum price" />
                <span>to</span>
                <input type="number" min="0" placeholder="Max $" value={max} onChange={(e) => setMax(e.target.value)} aria-label="Maximum price" />
              </div>
            </fieldset>
            <button className="hx-btn hx-btn--ghost flt-apply" onClick={() => setOpen(false)}>Show {list.length} results</button>
          </aside>

          <section aria-live="polite">
            <div className="cl-bar">
              <p><b>{list.length}</b> {list.length === 1 ? "product" : "products"}</p>
              <button className="cl-fbtn" onClick={() => setOpen(true)}><Icon name="plus" size={16} /> Filters</button>
              <label>Sort by <select value={sort} onChange={(e) => setSort(e.target.value)}>{Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
              <div className="cl-view" role="group" aria-label="Layout">
                <button className={view === "grid" ? "on" : ""} onClick={() => setView("grid")} aria-label="Grid view" aria-pressed={view === "grid"}><svg viewBox="0 0 20 20" width="18" height="18"><path d="M2 2h7v7H2zM11 2h7v7h-7zM2 11h7v7H2zM11 11h7v7h-7z" fill="currentColor" /></svg></button>
                <button className={view === "list" ? "on" : ""} onClick={() => setView("list")} aria-label="List view" aria-pressed={view === "list"}><svg viewBox="0 0 20 20" width="18" height="18"><path d="M2 3h16v4H2zM2 9h16v4H2zM2 15h16v3H2z" fill="currentColor" /></svg></button>
              </div>
            </div>

            {(chips.length > 0 || term || specs.length > 0) && (
              <div className="cl-chips">
                {chips.map((c) => (<button key={c.k + c.v} onClick={() => (c.k === "price" ? (setMin(""), setMax("")) : toggle(c.k, c.v))}>{c.v}<Icon name="close" size={12} /></button>))}
                {term && <button onClick={() => setTerm("")}>"{term}"<Icon name="close" size={12} /></button>}
                <button className="clr" onClick={clear}>Clear all</button>
              </div>
            )}

            {list.length === 0 ? (
              <div className="cl-empty"><h2>No matches</h2><p>Try removing a filter or searching a broader term.</p><button className="hx-btn" onClick={clear}>Clear all filters</button></div>
            ) : (
              <>
                <div className={`cl-grid ${view}`}>{list.slice(0, limit).map((p) => <ProductCard key={p.id} p={p} />)}</div>
                {limit < list.length && (<div className="cl-more"><p>Showing {Math.min(limit, list.length)} of {list.length}</p><button className="hx-btn hx-btn--ghost" onClick={() => setLimit((l) => l + 9)}>Load more</button></div>)}
              </>
            )}
          </section>
        </div>
      </div>
      <div className={`flt-scrim${open ? " open" : ""}`} onClick={() => setOpen(false)} />
    </main>
  );
}
