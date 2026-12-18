import Link from "next/link";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className={"brand-lockup" + (inverse ? " brand-lockup-inverse" : "")} aria-label="Master's Coffee House and Bakery home">
      <span className="brand-emblem" aria-hidden="true">
        <svg viewBox="0 0 52 52" role="presentation">
          <circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="26" cy="26" r="19.5" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth=".7" />
          <path d="M14 34V17h4.4l7.6 10.6L33.6 17H38v17h-4V23.1l-8 10.8-8-10.8V34z" fill="currentColor" />
        </svg>
      </span>
      <span className="brand-type">
        <strong>MASTER'S</strong>
        <small>COFFEE HOUSE &amp; BAKERY</small>
      </span>
    </Link>
  );
}
