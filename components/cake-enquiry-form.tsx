"use client";

import { useState } from "react";
import { whatsappUrl } from "@/lib/whatsapp";

export function CakeEnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = [
      "Hello Master's, I'd like to enquire about a celebration cake.",
      "",
      "Name: " + String(data.get("name") || ""),
      "Phone: " + String(data.get("phone") || ""),
      "Date needed: " + String(data.get("date") || ""),
      "Occasion: " + String(data.get("occasion") || ""),
      "Size / servings: " + String(data.get("size") || ""),
      "Preferred flavour: " + String(data.get("flavour") || "Please advise"),
      "Message on cake: " + String(data.get("message") || "Not specified"),
      "Theme / details: " + String(data.get("notes") || "Not specified"),
      "Branch: Meru",
      "",
      "Please confirm available options, lead time, delivery or pickup and final pricing. I can attach a reference photo in this chat."
    ];
    setSubmitted(true);
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label><span>Your name</span><input name="name" autoComplete="name" required placeholder="Name" maxLength={80} /></label>
        <label><span>Phone number</span><input name="phone" type="tel" autoComplete="tel" required placeholder="07XX XXX XXX" maxLength={18} /></label>
      </div>
      <div className="form-row">
        <label><span>Date needed</span><input name="date" type="date" required min={new Date().toISOString().slice(0, 10)} /></label>
        <label><span>Occasion</span><select name="occasion" required defaultValue=""><option value="" disabled>Select occasion</option><option>Birthday</option><option>Graduation</option><option>Wedding</option><option>Anniversary</option><option>Office celebration</option><option>Other</option></select></label>
      </div>
      <div className="form-row">
        <label><span>Size / servings</span><select name="size" required defaultValue=""><option value="" disabled>Choose a size</option><option>Small · 5–10 servings</option><option>Medium · 10–20 servings</option><option>Large · 20–35 servings</option><option>Extra large · 35+ servings</option><option>Help me choose</option></select></label>
        <label><span>Preferred flavour</span><select name="flavour" defaultValue=""><option value="">No preference / advise me</option><option>Black Forest</option><option>Vanilla</option><option>Chocolate</option><option>White Forest</option><option>Red velvet</option><option>Other / custom</option></select></label>
      </div>
      <label><span>Message on the cake</span><input name="message" placeholder="Happy birthday..." maxLength={100} /></label>
      <label><span>Theme and extra details</span><textarea name="notes" rows={3} placeholder="Colours, design ideas, delivery or anything else..." maxLength={500} /></label>
      <label className="form-checkbox"><input type="checkbox" name="reference" /><span>I have an inspiration photo to attach in WhatsApp.</span></label>
      <button className="button button-primary form-submit" type="submit">{submitted ? "Open WhatsApp again ↗" : "Send cake enquiry on WhatsApp ↗"}</button>
      <p className="form-footnote">Your message opens WhatsApp to the contact number currently configured for this demo. The cake is not booked until the café confirms your details.</p>
    </form>
  );
}
