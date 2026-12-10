// Hand-drawn decorations, drawn from scratch as inline SVG so they take the theme colours.

/** Brush-stroke underline that sits under a word. */
export function Underline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 24"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`draw-in ${className}`}
    >
      <path
        pathLength={1}
        d="M4 16C60 6 130 4 200 8c32 2 62 5 94 2"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        pathLength={1}
        d="M40 20c50-6 120-8 200-4"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".7"
      />
    </svg>
  );
}

/** Round sticker with text running around the edge; the ring rotates slowly. */
export function Badge({ className = "" }: { className?: string }) {
  const text = "REAL MATCHA • ORIGINAL TASTE • ";
  return (
    <div className={`relative grid aspect-square place-items-center rounded-full bg-cream text-brand shadow-xl shadow-brand-deep/30 ${className}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
        </defs>
        <text className="fill-current font-sans text-[10.5px] font-bold tracking-[0.12em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      {/* centre leaf */}
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-1/3 text-leaf">
        <path fill="currentColor" d="M20 3C10 3 4 9 4 16c0 1.6.4 3 1 4 1-4 4-8 9-10-4 3-6 6-7 11 1 .3 2 .5 3 .5 7 0 10-7 10-18Z" />
      </svg>
      <span className="sr-only">Real matcha, original taste</span>
    </div>
  );
}

/** Sketchy curved arrow with a handwritten note. Points to the right. */
export function SketchArrow({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`flex flex-col items-start text-cream ${className}`} aria-hidden="true">
      <span className="-rotate-6 font-hand text-2xl leading-none lg:text-3xl">{label}</span>
      <svg viewBox="0 0 120 70" fill="none" className="ml-6 w-24 lg:w-28">
        <path
          d="M6 6c4 30 30 52 96 50"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M88 44l16 12-18 8"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
