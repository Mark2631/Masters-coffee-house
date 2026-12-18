"use client";

import Link from "next/link";
import { useStore } from "@/components/store-provider";
import { whatsappUrl } from "@/lib/whatsapp";

export function MobileActionBar() {
  const { itemCount } = useStore();

  return (
    <nav className="mobile-action-bar" aria-label="Quick contact actions">
      <a href="tel:+254745706087">
        <span className="mobile-action-icon" aria-hidden="true">☎</span>
        <small>Call</small>
      </a>
      <a className="mobile-action-whatsapp" href={whatsappUrl("Hello Master's, I'd like to make an enquiry or place an order.")} target="_blank" rel="noreferrer">
        <span className="mobile-action-icon" aria-hidden="true">◉</span>
        <small>WhatsApp</small>
      </a>
      <Link href="/order" className="mobile-action-bag">
        <span className="mobile-action-icon" aria-hidden="true">▢<b>{itemCount}</b></span>
        <small>My bag</small>
      </Link>
    </nav>
  );
}
