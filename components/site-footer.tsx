import Link from "next/link";
import { Brand } from "@/components/brand";
import { activeBranch, business } from "@/lib/data";
import { CALL_NUMBER, whatsappUrl } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top page-container">
        <div className="footer-brand-column">
          <Brand inverse />
          <p>Where every bite and sip is a masterpiece. A good cup, a fresh bake and a table waiting in Meru.</p>
          <div className="footer-socials">
            <a href={business.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
            <a href={business.facebook} target="_blank" rel="noreferrer">Facebook ↗</a>
          </div>
        </div>
        <div className="footer-column">
          <span className="footer-label">EXPLORE</span>
          <Link href="/menu">The menu</Link>
          <Link href="/order">Order online</Link>
          <Link href="/cakes">Cakes &amp; events</Link>
          <Link href="/locations">Our locations</Link>
        </div>
        <div className="footer-column">
          <span className="footer-label">VISIT MASTER'S</span>
          <strong>{activeBranch.name}</strong>
          <span>{activeBranch.address}</span>
          <a href={"tel:" + CALL_NUMBER}>{business.phone}</a>
          <a href={"mailto:" + business.email}>{business.email}</a>
        </div>
        <div className="footer-cta-column">
          <span className="footer-label">LET'S MAKE IT A GOOD DAY</span>
          <h3>Your table is waiting.</h3>
          <a className="button button-cream" href={whatsappUrl("Hello Master's, I'd like to find out more.")} target="_blank" rel="noreferrer">Talk to our team <span>↗</span></a>
          <Link className="footer-directions" href="/locations/meru">Get directions to Meru ↗</Link>
        </div>
      </div>
      <div className="footer-bottom page-container">
        <span>© {new Date().getFullYear()} Master's Coffee House &amp; Bakery. Meru, Kenya.</span>
        <span className="footer-demo">Website concept · Demo prices &amp; checkout simulation</span>
        <Link href="/">Back to top ↑</Link>
      </div>
    </footer>
  );
}
