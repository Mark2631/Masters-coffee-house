import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { branches, getBranchBySlug } from "@/lib/data";

export function generateStaticParams() {
  return branches.map((branch) => ({ slug: branch.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);
  if (!branch) return { title: "Location not found" };
  return { title: branch.city, description: "Find Master's Coffee House & Bakery at " + branch.address };
}

export default async function BranchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);
  if (!branch) notFound();

  return (
    <div className="inner-page">
      <section className="branch-detail-hero">
        <div className="branch-detail-image"><Image src="https://image-worker.mindtrip.ai/image-resize/format%3Dwebp%2Cw%3D720/https%3A/images.mindtrip.ai/restaurants/27ae/890e/7d5c/19e8/4260/d617/b377/2bb6" alt="Master's Coffee House and Bakery Meru counter and bakery display" fill priority sizes="(max-width: 760px) 100vw, 52vw" /></div>
        <div className="branch-detail-copy"><span className="eyebrow"><i /> MASTER'S · {branch.city.toUpperCase()}</span><h1>Your table<br />is <em>right here.</em></h1><p>Find the Meru café on Njuri Ncheke Street. Come by for coffee, bakery favourites and a meal, or contact the team to plan an order.</p><a className="button button-primary" href={branch.mapsUrl} target="_blank" rel="noreferrer">Get directions ↗</a></div>
      </section>
      <section className="page-container branch-detail-content section-pad">
        <div className="branch-detail-grid">
          <div><span className="eyebrow"><i /> VISIT THE BRANCH</span><h2>Master's in <em>Meru.</em></h2><p>{branch.address}</p><p className="branch-landmark">{branch.landmark}</p><div className="branch-contact-actions"><a className="button button-primary" href={"tel:" + branch.phone.replaceAll(" ", "")}>Call the branch ↗</a><a className="button button-outline" href={"https://wa.me/254745706087?text=" + encodeURIComponent("Hello Master's, I am enquiring about the Meru branch.")} target="_blank" rel="noreferrer">WhatsApp ↗</a></div></div>
          <div className="branch-detail-facts"><div><span>01</span><strong>Address</strong><p>{branch.address}</p></div><div><span>02</span><strong>Hours</strong><p>{branch.hoursNote}</p></div><div><span>03</span><strong>Services</strong><p>{branch.services.join(" · ")}</p></div><div><span>04</span><strong>Contact</strong><p>{branch.phone}<br />{branch.email}</p></div></div>
        </div>
        <div className="branch-bottom-cta"><div><span className="eyebrow"><i /> READY WHEN YOU ARE</span><h2>Order something <em>good.</em></h2></div><Link className="button button-primary" href="/menu">Explore the menu ↗</Link></div>
      </section>
    </div>
  );
}
