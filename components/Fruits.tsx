type Props = { className?: string };

export function Mango({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path d="M60 22c4-8 14-12 22-10-4 8-12 12-22 10z" fill="#4c9a3c" />
      <path d="M58 24c-26 2-40 26-36 52 4 24 26 36 46 30 22-6 32-28 28-50-4-20-18-34-38-32z" fill="#f7b32b" />
      <path d="M40 40c8-8 20-10 28-6-12 0-22 6-28 16z" fill="#fde08a" opacity=".8" />
      <path d="M86 60c2 20-10 38-28 42 16-8 24-24 22-44z" fill="#e8892a" opacity=".6" />
      <path d="M58 24l2-8" stroke="#6b4a2b" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Apple({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path d="M60 34c-6-14-2-22 2-24" stroke="#6b4a2b" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M64 26c8-12 22-12 28-8-8 10-20 12-28 8z" fill="#4c9a3c" />
      <path d="M60 36c-10-8-34-8-40 16-6 22 8 52 26 56 6 1 10-2 14-2s8 3 14 2c18-4 32-34 26-56-6-24-30-24-40-16z" fill="#e23b3b" />
      <path d="M34 50c4-8 12-10 18-8-10 4-14 10-16 18z" fill="#ff8a80" opacity=".7" />
    </svg>
  );
}

export function Banana({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path d="M22 30c-6 36 18 72 70 66 8-1 10-8 4-10-40 4-60-22-62-56-1-6-10-6-12 0z" fill="#ffd43b" />
      <path d="M30 34c2 30 20 52 56 56-34 0-54-22-56-56z" fill="#f2b705" opacity=".7" />
      <path d="M22 30l-2-10 10 2z" fill="#6b4a2b" />
      <circle cx="96" cy="88" r="3" fill="#6b4a2b" />
    </svg>
  );
}

export function Grapes({ className }: Props) {
  const berries: [number, number][] = [
    [46, 46], [62, 46], [78, 46], [54, 60], [70, 60], [86, 58],
    [46, 74], [62, 74], [78, 72], [54, 88], [70, 86], [62, 100],
  ];
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path d="M62 36V20" stroke="#6b4a2b" strokeWidth="4" strokeLinecap="round" />
      <path d="M64 26c10-10 26-8 30-2-10 8-22 8-30 2z" fill="#4c9a3c" />
      {berries.map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="9" fill="#7b3fa0" />
          <circle cx={cx - 3} cy={cy - 3} r="2.5" fill="#c79ae0" opacity=".8" />
        </g>
      ))}
    </svg>
  );
}

export function Orange({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="66" r="40" fill="#fb8c1e" />
      <circle cx="46" cy="52" r="10" fill="#ffc078" opacity=".6" />
      <path d="M60 26c4-10 16-14 24-10-4 10-16 12-24 10z" fill="#4c9a3c" />
      <circle cx="60" cy="27" r="3" fill="#6b4a2b" />
    </svg>
  );
}

export function Watermelon({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path d="M12 44h96c0 30-22 54-48 54S12 74 12 44z" fill="#2f8f3a" />
      <path d="M18 44h84c0 26-19 47-42 47S18 70 18 44z" fill="#e9f5db" />
      <path d="M22 44h76c0 23-17 42-38 42S22 67 22 44z" fill="#ef4b5a" />
      {[[40, 56], [54, 66], [68, 56], [80, 62], [60, 76], [46, 72]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="2.4" ry="3.6" fill="#2b2b2b" />
      ))}
    </svg>
  );
}

export function Pomegranate({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path d="M50 26l4 10h12l4-10-8 4-2-8-2 8z" fill="#a61e2f" />
      <circle cx="60" cy="70" r="38" fill="#c62f3f" />
      <circle cx="46" cy="56" r="9" fill="#e87a86" opacity=".6" />
    </svg>
  );
}

export function Dates({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path d="M60 14v26M60 22l-22 20M60 22l22 20" stroke="#c49a5a" strokeWidth="3" strokeLinecap="round" />
      {[[36, 58], [60, 54], [84, 58], [46, 84], [72, 84]].map(([x, y], i) => (
        <g key={i} transform={`rotate(${i % 2 ? 12 : -12} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx="11" ry="17" fill="#7a3b1c" />
          <ellipse cx={x - 3} cy={y - 6} rx="3" ry="6" fill="#b5683a" opacity=".7" />
        </g>
      ))}
    </svg>
  );
}

export function Pineapple({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path d="M60 40L48 8l10 14 2-18 2 18 10-14z" fill="#3d8b37" />
      <path d="M60 40L40 18l14 22M60 40l20-22-14 22" fill="#4c9a3c" />
      <ellipse cx="60" cy="76" rx="28" ry="38" fill="#f5b82e" />
      <path d="M38 60l44 36M34 80l40 30M46 44l40 34M82 60L38 96M86 80l-40 30M74 44L34 78" stroke="#c98a14" strokeWidth="2" />
    </svg>
  );
}

export const fruitList = [
  { name: "Mangoes", note: "Alphonso, Kesar & seasonal varieties", Icon: Mango, tint: "#fff4dc" },
  { name: "Apples", note: "Kashmir, Himachal & imported", Icon: Apple, tint: "#ffe9e9" },
  { name: "Bananas", note: "Fresh ripened bunches daily", Icon: Banana, tint: "#fff9d9" },
  { name: "Grapes", note: "Green & black, Nashik farms", Icon: Grapes, tint: "#f3e8fa" },
  { name: "Oranges", note: "Nagpur oranges & sweet lime", Icon: Orange, tint: "#fff0e0" },
  { name: "Watermelon", note: "Juicy summer stock in bulk", Icon: Watermelon, tint: "#e8f6ec" },
  { name: "Pomegranate", note: "Bhagwa, rich & ruby red", Icon: Pomegranate, tint: "#fde6e9" },
  { name: "Dates", note: "Premium dates, all grades", Icon: Dates, tint: "#f6ece4" },
  { name: "Pineapple", note: "Sweet & tangy, crate supply", Icon: Pineapple, tint: "#fff6dc" },
];
