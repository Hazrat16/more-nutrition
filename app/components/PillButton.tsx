type Props = {
  href: string;
  children: string;
  white?: boolean;
  className?: string;
};

/** Reference-style button: a round arrow badge joined to a pill label. */
export default function PillButton({ href, children, white, className = "" }: Props) {
  return (
    <a href={href} className={`btn ${white ? "is-white" : ""} ${className}`}>
      <span className="btn-icon" aria-hidden="true">
        <svg viewBox="0 0 10 10" fill="none">
          <path d="M1.5 8.5l7-7M3 1.5h5.5V7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="btn-label">{children}</span>
    </a>
  );
}
