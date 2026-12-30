const C = 250;

/** A wedge of the board between two radii. */
function wedge(i: number, inner: number, outer: number) {
  const step = Math.PI / 6;
  const at = (r: number, n: number) => `${(C + r * Math.sin((n - 0.5) * step)).toFixed(1)} ${(C - r * Math.cos((n - 0.5) * step)).toFixed(1)}`;
  return `M${at(inner, i)}L${at(outer, i)}A${outer} ${outer} 0 0 1 ${at(outer, i + 1)}L${at(inner, i + 1)}A${inner} ${inner} 0 0 0 ${at(inner, i)}z`;
}

/** Where each dart lands, and its label. Every throw is closer than the last. */
const THROWS = [
  { x: 96, y: 372, label: "Guess", lx: 104, ly: 428, w: 104 },
  { x: 172, y: 160, label: "Measure", lx: 112, ly: 98, w: 126 },
  { x: C, y: C, label: "Adjust", lx: 262, ly: 318, w: 108 },
];

/** The hero picture: how a model learns, told with darts, as in the neural networks post. */
export function Dartboard() {
  return (
    <svg
      viewBox="0 0 500 500"
      className="mx-auto w-full max-w-[21rem] overflow-visible sm:max-w-md lg:max-w-none"
      role="img"
      aria-label="Three darts on a dartboard, each closer to the centre: guess, measure, adjust. The last one hits the middle."
    >
      <g stroke="#0a0b0e" strokeLinejoin="round">
        <circle cx={C} cy={C} r="232" fill="#0a0b0e" />
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} strokeWidth="4">
            <path d={wedge(i, 40, 206)} fill={i % 2 ? "#1a1b20" : "#ecefe8"} />
            <path d={wedge(i, 186, 206)} fill={i % 2 ? "#ecefe8" : "#b3a87f"} />
            <path d={wedge(i, 112, 130)} fill={i % 2 ? "#ecefe8" : "#b3a87f"} />
          </g>
        ))}
        <circle cx={C} cy={C} r="40" fill="#b3a87f" strokeWidth="6" />
        <circle cx={C} cy={C} r="17" fill="#0a0b0e" />
      </g>
      {THROWS.map(({ x, y, label, lx, ly, w }, i) => (
        <g key={label} className="dart" style={{ animationDelay: `${0.3 + i * 0.7}s` }}>
          <g transform={`translate(${x} ${y})`} stroke="#0a0b0e" strokeLinejoin="round" strokeLinecap="round">
            <path d="M0 0L26 -23" strokeWidth="11" stroke="#ecefe8" />
            <path d="M0 0L26 -23" strokeWidth="5" />
            <path d="M20 -26L29 -16L77 -58L68 -68z" fill="#b3a87f" strokeWidth="5" />
            <path d="M70 -61L74 -104L104 -128L108 -98L134 -92L112 -64z" fill="#ecefe8" strokeWidth="5" />
            <path d="M72 -62L108 -98" strokeWidth="4" />
          </g>
          <g transform={`translate(${lx} ${ly}) rotate(-3)`}>
            <rect width={w} height="38" x={-w / 2} y="-19" fill="#ecefe8" stroke="#0a0b0e" strokeWidth="4" />
            <text textAnchor="middle" y="8" fontSize="23" className="font-extrabold" fill="#0a0b0e">{label}</text>
          </g>
        </g>
      ))}
      <g className="thunk">
        <text transform="translate(362 446) rotate(-7)" textAnchor="middle" fontSize="72" letterSpacing="1" strokeWidth="16" strokeLinejoin="round" fill="#b3a87f" stroke="#0a0b0e" className="font-black [paint-order:stroke]" aria-hidden>THUNK!</text>
      </g>
    </svg>
  );
}
