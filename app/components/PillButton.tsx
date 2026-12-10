type Props = {
  href: string;
  children: string;
  white?: boolean;
  className?: string;
};

function Arrow({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M1.5 8.5l7-7M3 1.5h5.5V7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Reference-style button: a round arrow badge joined to a pill label.
 * On hover the arrow flies out to the top-right and a fresh one slides in from the bottom-left.
 */
export default function PillButton({ href, children, white, className = "" }: Props) {
  return (
    <a href={href} className={`btn ${white ? "is-white" : ""} ${className}`}>
      <span className="btn-icon">
        <Arrow className="btn-arrow" />
        <Arrow className="btn-arrow is-next" />
      </span>
      <span className="btn-label">{children}</span>
    </a>
  );
}
