const P = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  up: "M12 19V5M6 11l6-6 6 6",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  chat: "M4 5h16v11H9l-5 4z",
  search: "M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5",
  plus: "M12 5v14M5 12h14",
  check: "M5 12l5 5 9-10",
  close: "M6 6l12 12M18 6L6 18",
};

export default function Icon({ name, size = 18, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true" {...rest}>
      <path d={P[name]} />
    </svg>
  );
}
