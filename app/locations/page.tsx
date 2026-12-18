import type { Metadata } from "next";
import Link from "next/link";
import { branches } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Locations",
  description: "Find Master's Coffee House & Bakery in Meru, Kenya."
};

export default function LocationsPage() {
  return (
    <div className="inner-page">
      <section className="inner-hero inner-hero-locations"><div className="page-container"><span className="eyebrow"><i /> FIND YOUR MASTER'S</span><h1>One good place<br /><em>to start.</em></h1><p>We're starting with the Meru branch. This locations directory is built to grow as more verified branches are added.</p></div></section>
      <section className="page-container locations-page-content section-pad">
        <div className="locations-heading"><div><span className="eyebrow"><i /> CURRENT LOCATION</span><h2>Find us in <em>Meru.</em></h2></div><span className="branch-count">01 <small>VERIFIED BRANCH PROFILE</small></span></div>
        <div className="branch-directory">
          {branches.map((branch) => (
            <article className="branch-directory-card" key={branch.id}>
              <div className="branch-directory-image"><div className="branch-photo-placeholder"><span>MASTER'S</span><small>MERU · KENYA</small></div><span className="branch-status">MERU BRANCH</span></div>
              <div className="branch-directory-info"><span className="eyebrow"><i /> {branch.city}</span><h3>{branch.name}</h3><p>{branch.address}</p><div className="branch-services">{branch.services.map((service) => <span key={service}>{service}</span>)}</div><div className="branch-card-actions"><Link className="button button-primary" href={"/locations/" + branch.slug}>Branch details ↗</Link><a className="text-link" href={branch.mapsUrl} target="_blank" rel="noreferrer">Directions ↗</a></div></div>
            </article>
          ))}
        </div>
        <div className="future-branches-note"><span>+</span><div><strong>More Master's locations, one experience.</strong><p>Additional branches can be added to this directory with their own contact details, menu availability, opening hours, delivery settings and order routing once the business confirms them.</p></div></div>
      </section>
    </div>
  );
}
