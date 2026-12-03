import React from "react";

/* Architectural CAD-style technical schematic overlays for catalog pages */
export default function CatalogSchematic({ type }) {
  const stroke = "#0d3b82";
  const accent = "#d3202a";
  const dim = "#64748b";

  switch (type) {
    case "manhole":
      return (
        <svg viewBox="0 0 220 110" className="fb-cad-svg" aria-hidden="true">
          <rect x="45" y="16" width="130" height="78" fill="none" stroke={stroke} strokeWidth="1.5" strokeDasharray="3 2" />
          <path d="M70 86 L70 42 L86 24 L134 24 L150 42 L150 86 Z" fill="rgba(13,59,130,0.06)" stroke={stroke} strokeWidth="2" />
          <line x1="70" y1="54" x2="150" y2="54" stroke={stroke} strokeWidth="1.2" />
          <line x1="70" y1="70" x2="150" y2="70" stroke={stroke} strokeWidth="1.2" />
          <line x1="110" y1="12" x2="110" y2="96" stroke={accent} strokeWidth="1" strokeDasharray="4 2" />
          <text x="158" y="34" fontSize="8" fill={dim} fontFamily="monospace">CONE</text>
          <text x="158" y="64" fontSize="8" fill={dim} fontFamily="monospace">RISER</text>
          <text x="158" y="84" fontSize="8" fill={dim} fontFamily="monospace">BASE</text>
        </svg>
      );
    case "culvert":
      return (
        <svg viewBox="0 0 220 110" className="fb-cad-svg" aria-hidden="true">
          <rect x="48" y="20" width="124" height="70" fill="rgba(13,59,130,0.06)" stroke={stroke} strokeWidth="2" />
          <polygon points="64,34 156,34 156,76 64,76" fill="#fff" stroke={stroke} strokeWidth="1.6" />
          <polygon points="64,34 74,34 64,44" fill={accent} opacity="0.7" />
          <polygon points="156,34 146,34 156,44" fill={accent} opacity="0.7" />
          <line x1="48" y1="98" x2="172" y2="98" stroke={accent} strokeWidth="1" />
          <text x="92" y="106" fontSize="8" fill={dim} fontFamily="monospace">6'–10' SPAN</text>
        </svg>
      );
    case "vault":
      return (
        <svg viewBox="0 0 220 110" className="fb-cad-svg" aria-hidden="true">
          <rect x="52" y="22" width="116" height="68" fill="rgba(13,59,130,0.06)" stroke={stroke} strokeWidth="2" />
          <rect x="64" y="32" width="92" height="48" fill="#fff" stroke={stroke} strokeWidth="1.4" />
          <circle cx="82" cy="56" r="7" fill="none" stroke={accent} strokeWidth="1.5" />
          <circle cx="138" cy="56" r="7" fill="none" stroke={accent} strokeWidth="1.5" />
          <text x="72" y="16" fontSize="8" fill={dim} fontFamily="monospace">AASHTO HS-25 LID</text>
        </svg>
      );
    case "stormwater":
      return (
        <svg viewBox="0 0 220 110" className="fb-cad-svg" aria-hidden="true">
          <path d="M40 84 L40 44 Q110 14 180 44 L180 84 Z" fill="rgba(13,59,130,0.06)" stroke={stroke} strokeWidth="2" />
          <path d="M56 84 L56 50 Q110 28 164 50 L164 84" fill="#fff" stroke={stroke} strokeWidth="1.4" />
          <line x1="68" y1="74" x2="152" y2="74" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x="78" y="66" fontSize="8" fill="#0284c7" fontFamily="monospace">DETENTION VOID</text>
        </svg>
      );
    case "structural":
      return (
        <svg viewBox="0 0 220 110" className="fb-cad-svg" aria-hidden="true">
          <path d="M30 28 L190 28 L190 40 L152 40 L146 84 L132 84 L126 40 L94 40 L88 84 L74 84 L68 40 L30 40 Z" fill="rgba(13,59,130,0.08)" stroke={stroke} strokeWidth="2" />
          <circle cx="81" cy="72" r="2.5" fill={accent} />
          <circle cx="139" cy="72" r="2.5" fill={accent} />
          <text x="66" y="18" fontSize="8" fill={dim} fontFamily="monospace">PRESTRESSED DOUBLE TEE</text>
        </svg>
      );
    case "mold":
      return (
        <svg viewBox="0 0 220 110" className="fb-cad-svg" aria-hidden="true">
          <rect x="46" y="24" width="128" height="62" fill="none" stroke={stroke} strokeWidth="2" />
          <rect x="64" y="34" width="92" height="42" fill="rgba(211,32,42,0.08)" stroke={accent} strokeWidth="1.5" strokeDasharray="4 2" />
          <line x1="40" y1="55" x2="64" y2="55" stroke={accent} strokeWidth="2" />
          <line x1="156" y1="55" x2="180" y2="55" stroke={accent} strokeWidth="2" />
          <text x="68" y="99" fontSize="8" fill={dim} fontFamily="monospace">CAM-LOCK COLLAPSIBLE CORE</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 220 110" className="fb-cad-svg" aria-hidden="true">
          <rect x="78" y="16" width="64" height="52" fill="rgba(13,59,130,0.06)" stroke={stroke} strokeWidth="2" />
          <polygon points="78,68 142,68 118,92 102,92" fill="rgba(211,32,42,0.09)" stroke={stroke} strokeWidth="1.8" />
          <line x1="110" y1="10" x2="110" y2="98" stroke={accent} strokeWidth="1" strokeDasharray="4 2" />
          <text x="150" y="42" fontSize="8" fill={dim} fontFamily="monospace">100T SILO</text>
        </svg>
      );
  }
}
