import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";

const ACTIONS = [
  { label: "Email sales@usfoundries.com", icon: "mail", href: "mailto:sales@usfoundries.com" },
  { label: "Call (631) 458-1111", icon: "phone", href: "tel:6314581111" },
  { label: "USF Engineering Desk", icon: "chat", to: "/contact" },
];

export default function FloatingDock() {
  const [open, setOpen] = useState(false);
  const [pct, setPct] = useState(0);
  const root = useRef(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setPct(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    const onDoc = (e) => { if (root.current && !root.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onDoc);
      document.removeEventListener("keydown", onKey);
      cancelAnimationFrame(raf);
    };
  }, []);

  const C = 2 * Math.PI * 20;
  return (
    <div className={`dock${open ? " is-open" : ""}`} ref={root}>
      <button type="button" className={`dock-top${pct > 0.06 ? " show" : ""}`} aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="20" className="trk" />
          <circle cx="24" cy="24" r="20" className="bar" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} />
        </svg>
        <Icon name="up" size={16} />
      </button>

      <ul className="dock-acts" id="dock-acts">
        {ACTIONS.map((a, i) => (
          <li key={a.label} style={{ "--i": i }}>
            {a.to ? (
              <Link to={a.to} tabIndex={open ? 0 : -1}><span>{a.label}</span><i><Icon name={a.icon} size={18} /></i></Link>
            ) : (
              <a href={a.href} tabIndex={open ? 0 : -1}><span>{a.label}</span><i><Icon name={a.icon} size={18} /></i></a>
            )}
          </li>
        ))}
      </ul>

      <button type="button" className="dock-main" aria-expanded={open} aria-controls="dock-acts"
        onClick={() => setOpen((v) => !v)}>
        <span className="dock-live" aria-hidden="true" />
        <span>{open ? "Close" : "Talk to the desk"}</span>
        <Icon name={open ? "close" : "chat"} size={18} />
      </button>
    </div>
  );
}
