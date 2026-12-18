import Image from "next/image";
import Link from "next/link";
import { MenuBrowser } from "@/components/menu-browser";
import { activeBranch, business, reviewHighlights } from "@/lib/data";
import { whatsappUrl } from "@/lib/whatsapp";

const branchPhoto = "https://image-worker.mindtrip.ai/image-resize/format%3Dwebp%2Cw%3D720/https%3A/images.mindtrip.ai/restaurants/27ae/890e/7d5c/19e8/4260/d617/b377/2bb6";

export function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-background-grain" />
        <div className="page-container home-hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><i /> COFFEE HOUSE · BAKERY · MERU, KENYA</span>
            <h1>Made for the <em>moments</em> that matter.</h1>
            <p className="hero-description">Start with good coffee. Stay for something freshly baked. Gather around a table for the food, the people and everything in between.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/menu">Explore the menu <span>↗</span></Link>
              <a className="button button-text" href={whatsappUrl("Hello Master's, I'd like to place an order or make an enquiry.")} target="_blank" rel="noreferrer">Order on WhatsApp <span>↗</span></a>
            </div>
            <div className="hero-address"><span className="location-pip" />{activeBranch.address}</div>
            <div className="hero-small-note">A LOCAL FAVOURITE. A TABLE FOR EVERYONE.</div>
          </div>
          <div className="hero-image-column">
            <div className="hero-image-main">
              <Image src={branchPhoto} alt="Master's Coffee House and Bakery Meru counter and bakery display, photographed in the branch" fill priority sizes="(max-width: 720px) 100vw, 52vw" className="hero-image" />
              <span className="hero-photo-caption">MASTER'S · MERU BRANCH <b>01 / 01</b></span>
            </div>
            <div className="hero-image-stamp"><span>GOOD FOOD</span><strong>GOOD<br />COMPANY</strong><span>MADE FOR MERU</span></div>
            <div className="hero-photo-credit">Branch image from a public listing · replace with owner-approved master photography.</div>
          </div>
        </div>
        <div className="hero-bottom-rule page-container"><span>FRESHLY PREPARED · GOOD COMPANY · MERU, KENYA</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="proof-band">
        <div className="page-container proof-band-inner">
          {reviewHighlights.map((item) => <a key={item.label} className="proof-stat" href={item.href} target="_blank" rel="noreferrer"><strong>{item.number}</strong><span><b>{item.label}</b><small>{item.detail}</small></span><i>↗</i></a>)}
          <div className="proof-stat proof-service"><strong>∞</strong><span><b>Come as you are</b><small>Dine in · Takeaway · Delivery</small></span></div>
        </div>
        <p className="page-container proof-source-note">Ratings are attributed to public listings and can change. Tripadvisor and Google may use different review samples.</p>
      </section>

      <section className="home-intro section-pad page-container" id="story">
        <div className="intro-aside"><span className="eyebrow"><i /> THE MASTER'S EXPERIENCE</span><span className="intro-aside-mark">M<span>.</span></span></div>
        <div className="intro-copy">
          <h2>A good cup. A fresh bake. A <em>reason to stay.</em></h2>
          <p>Master's brings a coffee house, a bakery and a kitchen together on Njuri Ncheke Street. Drop in for a morning coffee, share a pizza at lunch, pick up something sweet or make a celebration a little more special.</p>
          <Link className="text-link" href="/locations/meru">Discover the Meru branch <span>↗</span></Link>
        </div>
      </section>

      <section className="experience-section section-pad">
        <div className="page-container">
          <div className="section-heading section-heading-split">
            <div><span className="eyebrow"><i /> THE GOOD STUFF</span><h2>Choose your kind<br />of <em>good day.</em></h2></div>
            <p>From first cup to last slice, find something worth sitting down for. Explore the menu or build an order to take away.</p>
          </div>
          <div className="experience-grid">
            <Link href="/menu?category=Coffee" className="experience-card experience-coffee">
              <Image src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=84" alt="Coffee served in a warm café setting" fill sizes="(max-width: 700px) 100vw, 50vw" />
              <span className="experience-overline">01 / THE FIRST CUP</span><span className="experience-title">Coffee &amp;<br />slow mornings</span><span className="experience-arrow">↗</span>
            </Link>
            <Link href="/menu?category=Kitchen" className="experience-card experience-kitchen">
              <Image src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=84" alt="Pizza topped with vegetables and cheese" fill sizes="(max-width: 700px) 100vw, 50vw" />
              <span className="experience-overline">02 / SOMETHING TO SHARE</span><span className="experience-title">Kitchen<br />favourites</span><span className="experience-arrow">↗</span>
            </Link>
            <Link href="/menu?category=Bakery" className="experience-card experience-bakery">
              <Image src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=84" alt="Freshly baked croissants on a tray" fill sizes="(max-width: 700px) 100vw, 34vw" />
              <span className="experience-overline">03 / FROM THE OVEN</span><span className="experience-title">Golden bakery<br />favourites</span><span className="experience-arrow">↗</span>
            </Link>
            <Link href="/cakes" className="experience-card experience-cakes">
              <Image src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=84" alt="Decorated chocolate celebration cake" fill sizes="(max-width: 700px) 100vw, 34vw" />
              <span className="experience-overline">04 / FOR YOUR MOMENTS</span><span className="experience-title">Cakes made<br />to celebrate</span><span className="experience-arrow">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="menu-feature-section section-pad" id="menu">
        <div className="page-container">
          <div className="section-heading section-heading-split">
            <div><span className="eyebrow"><i /> A LITTLE SOMETHING FOR EVERYONE</span><h2>Find your <em>favourite.</em></h2></div>
            <div className="section-heading-side"><p>Browse a seeded menu inspired by dishes and drinks mentioned in public café listings. Today's actual availability and price are confirmed with the Meru team.</p><Link href="/menu" className="text-link">See the full menu <span>↗</span></Link></div>
          </div>
          <MenuBrowser compact />
        </div>
      </section>

      <section className="cake-callout-section">
        <div className="cake-callout-image"><Image src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1400&q=85" alt="Layered chocolate cake for a celebration" fill sizes="50vw" /></div>
        <div className="cake-callout-copy">
          <span className="eyebrow"><i /> MAKE IT A CELEBRATION</span>
          <h2>Some moments<br />deserve <em>cake.</em></h2>
          <p>Birthdays, graduations, office celebrations or a little surprise. Tell the Meru team what you have in mind and enquire about a custom cake.</p>
          <Link className="button button-primary" href="/cakes">Plan a celebration cake <span>↗</span></Link>
        </div>
      </section>

      <section className="visit-preview section-pad">
        <div className="page-container visit-preview-grid">
          <div>
            <span className="eyebrow"><i /> COME FIND US</span>
            <h2>Right here in<br /><em>the heart of Meru.</em></h2>
            <p>Meet us on Njuri Ncheke Street. Call ahead to confirm opening hours or message the team to plan your visit.</p>
            <div className="visit-preview-address"><span>⌖</span><div><strong>Master's Coffee House &amp; Bakery</strong><small>{activeBranch.address}</small></div></div>
            <div className="visit-preview-actions"><Link className="button button-primary" href="/locations/meru">Visit the Meru branch <span>↗</span></Link><a className="text-link" href={activeBranch.mapsUrl} target="_blank" rel="noreferrer">Get directions ↗</a></div>
          </div>
          <div className="visit-photo"><Image src={branchPhoto} alt="The Master's Meru bakery counter with fresh cakes and pastries" fill sizes="(max-width: 700px) 100vw, 50vw" /><span>THE MERU COUNTER · PUBLIC LISTING PHOTO</span></div>
        </div>
      </section>
    </>
  );
}
