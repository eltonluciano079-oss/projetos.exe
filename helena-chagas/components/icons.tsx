/** Ramo botânico em traço fino (linha, sem preenchimento). */
export function Sprig({ className }: { className?: string }) {
  const leaf = "M0 0C6-10 18-12 28-6 20 2 8 6 0 0ZM3-1 23-6";
  const leaves: [number, number, number][] = [
    [26, 94, -40],
    [30, 97, 48],
    [58, 85, -52],
    [63, 88, 40],
    [92, 70, -58],
    [98, 74, 34],
    [128, 50, -62],
    [133, 55, 28],
    [158, 30, -70],
    [164, 33, 18],
  ];
  return (
    <svg
      className={`sprig ${className ?? ""}`}
      viewBox="0 0 200 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 102C58 94 112 72 186 18" pathLength={1} />
      {leaves.map(([x, y, r], i) => (
        <path key={i} d={leaf} transform={`translate(${x} ${y}) rotate(${r})`} pathLength={1} />
      ))}
    </svg>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

export function Plus({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M10 4v12M4 10h12" />
    </svg>
  );
}

export function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 20.5 5 16A8.5 8.5 0 1 1 8.2 19.2Z" />
      <path d="M9 8.8c.3 2.4 2.6 4.8 5.2 5.4l1.2-1.2-1.8-1-.8.7c-.9-.4-1.7-1.2-2.1-2.1l.7-.8-1-1.8Z" />
    </svg>
  );
}
