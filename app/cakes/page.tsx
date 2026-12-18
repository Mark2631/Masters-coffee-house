import type { Metadata } from "next";
import Image from "next/image";
import { CakeEnquiryForm } from "@/components/cake-enquiry-form";

export const metadata: Metadata = {
  title: "Cakes & Events",
  description: "Enquire about celebration cakes, birthdays, graduations and special occasions at Master's Coffee House & Bakery in Meru."
};

export default function CakesPage() {
  return (
    <div className="inner-page">
      <section className="inner-hero inner-hero-cakes">
        <div className="page-container">
          <span className="eyebrow"><i /> FOR THE BIG AND LITTLE MOMENTS</span>
          <h1>Make the<br /><em>moment sweeter.</em></h1>
          <p>A birthday, a graduation, a thank-you or a just-because. Start your cake enquiry and let the Meru team help you plan something special.</p>
        </div>
      </section>
      <section className="page-container cakes-page-grid section-pad">
        <div className="cakes-story">
          <div className="cakes-story-image"><Image src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85" alt="A decorated layered chocolate cake for a celebration" fill sizes="(max-width: 760px) 100vw, 45vw" /></div>
          <span className="eyebrow"><i /> MADE FOR YOUR OCCASION</span>
          <h2>Something worth<br /><em>remembering.</em></h2>
          <p>Tell the team when you need the cake, how many people you're celebrating and the flavour or style you have in mind. You can attach an inspiration image directly in the WhatsApp conversation after sending the enquiry.</p>
          <div className="cake-service-list"><span>01 <b>Birthdays &amp; anniversaries</b></span><span>02 <b>Graduations &amp; milestones</b></span><span>03 <b>Office &amp; family celebrations</b></span></div>
        </div>
        <div className="cake-enquiry-panel">
          <div className="cake-enquiry-heading"><span className="eyebrow"><i /> START AN ENQUIRY</span><h2>Tell us what<br />you're <em>imagining.</em></h2><p>Share the details below. WhatsApp opens with your enquiry ready to send.</p></div>
          <CakeEnquiryForm />
        </div>
      </section>
    </div>
  );
}
