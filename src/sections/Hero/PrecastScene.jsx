/* Pure CSS 3D: a precast utility vault is lowered into place, unit by unit. */
const UNITS = [
  { k: 1, w: 270, h: 40, d: 270, y: 110, cls: "base" },
  { k: 2, w: 220, h: 110, d: 220, y: 35, cls: "body ko" },
  { k: 3, w: 256, h: 34, d: 256, y: -37, cls: "lid" },
  { k: 4, w: 96, h: 30, d: 96, y: -69, cls: "riser" },
];

function Block({ w, h, d, y, cls }) {
  const style = { "--w": `${w}px`, "--h": `${h}px`, "--d": `${d}px`, "--y": `${y}px` };
  return (
    <div className={`blk ${cls}`} style={style}>
      {["front", "back", "left", "right", "top", "bottom"].map((f) => (
        <i key={f} className={`f ${f}`} />
      ))}
    </div>
  );
}

export default function PrecastScene({ rigRef }) {
  return (
    <div className="stage" aria-hidden="true">
      <div className="rig" ref={rigRef}>
        <div className="spin">
          <div className="floor" />
          {UNITS.map((u) => (
            <div key={u.k} className={`drop drop${u.k}`}>
              <Block {...u} />
              {u.k === 4 && (<><i className="cable" /><i className="cable cable-x" /><i className="hook" /></>)}
            </div>
          ))}
        </div>
      </div>
      <span className="tag tag1">Riser · adjusts to grade</span>
      <span className="tag tag2">Lid · H-20 traffic rated</span>
      <span className="tag tag3">Walls · ASTM C478</span>
      <span className="tag tag4">Base slab · HL-93</span>
      <div className="stage-meter"><span>Setting a utility vault</span><b /></div>
    </div>
  );
}
