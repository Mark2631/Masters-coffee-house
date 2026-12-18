import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/checkout-flow";

export const metadata: Metadata = {
  title: "Your Order",
  description: "Review your Master's Meru order, choose pickup or delivery and complete the demo checkout."
};

export default function OrderPage() {
  return (
    <div className="inner-page">
      <section className="compact-page-hero">
        <div className="page-container"><span className="eyebrow"><i /> YOUR MASTER'S ORDER</span><h1>Good choice.<br /><em>Let's make it yours.</em></h1><p>Review your bag, tell us how you'd like it and choose a payment preference.</p></div>
      </section>
      <section className="page-container order-page-content section-pad"><CheckoutFlow /></section>
    </div>
  );
}
