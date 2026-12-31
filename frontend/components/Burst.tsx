const POINTS = Array.from({ length: 28 }, (_, i) => {
  const angle = (i * Math.PI) / 14;
  const radius = i % 2 ? 37 : 47;
  return `${(50 + radius * Math.sin(angle)).toFixed(1)},${(50 - radius * Math.cos(angle)).toFixed(1)}`;
}).join(" ");

/** A comic "pow" star with a word or number in it. */
export function Burst({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`relative inline-flex items-center justify-center font-black tracking-tight text-black ${className}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 overflow-visible" aria-hidden>
        <polygon points={POINTS} transform="translate(4 4)" fill="var(--shade)" stroke="var(--shade)" strokeWidth="3" strokeLinejoin="round" />
        <polygon points={POINTS} fill="#b3a87f" stroke="var(--edge)" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}
