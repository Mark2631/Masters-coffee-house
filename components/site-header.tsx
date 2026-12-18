"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Brand } from "@/components/brand";
import { useStore } from "@/components/store-provider";
import { business } from "@/lib/data";
import { CALL_NUMBER, whatsappUrl } from "@/lib/whatsapp";

const navigation = [
  { href: "/menu", label: "Menu" },
  { href: "/cakes", label: "Cakes & events" },
  { href: "/locations", label: "Locations" },
  { href: "/#story", label: "Our story" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { itemCount } = useStore();
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Brand />
        <button className={"mobile-menu-button" + (open ? " is-open" : "")} type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          <span /><span />
        </button>
        <nav className={"primary-navigation" + (open ? " nav-open" : "")} aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={pathname === item.href ? "nav-active" : ""}>{item.label}</Link>
          ))}
          <a href={business.instagram} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Instagram ↗</a>
        </nav>
        <div className="header-utilities">
          <Link className="header-cart" href="/order" aria-label={"Open order basket, " + itemCount + " items"}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 8H6" /><circle cx="10" cy="20" r="1.2" /><circle cx="17" cy="20" r="1.2" /></svg>
            <span>Bag</span><b>{itemCount}</b>
          </Link>
          <a className="button button-primary header-cta" href={whatsappUrl("Hello Master's, I'd like to make an enquiry.")} target="_blank" rel="noreferrer">Order on WhatsApp <span>↗</span></a>
        </div>
      </div>
      <div className="branch-ribbon">
        <span className="branch-ribbon-dot" />
        <span>MERU BRANCH</span>
        <span className="branch-ribbon-divider">/</span>
        <Link href="/locations/meru">Njuri Ncheke Street</Link>
        <span className="branch-ribbon-spacer" />
        <a href={"tel:" + CALL_NUMBER}>Call {business.phone}</a>
      </div>
    </header>
  );
}
