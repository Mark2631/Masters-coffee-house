import Link from "next/link";

export default function NotFound() {
  return <div className="not-found page-container"><span className="eyebrow"><i /> NOT ON THE MENU</span><h1>We can't find<br /><em>that page.</em></h1><p>Let's get you back to the good stuff.</p><Link className="button button-primary" href="/">Back to Master's ↗</Link></div>;
}
