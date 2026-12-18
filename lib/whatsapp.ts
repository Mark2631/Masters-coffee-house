import { business, type Product } from "@/lib/data";

export const WHATSAPP_NUMBER = "254745706087";
export const CALL_NUMBER = "+254745706087";

export function whatsappUrl(message: string) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}

export function buildProductOrderMessage(
  lines: Array<{ product: Product; quantity: number }>,
  details: { name: string; phone: string; fulfilment: string; location?: string; notes?: string; reference?: string }
) {
  const itemLines = lines.map(({ product, quantity }) =>
    "- " + product.name + " x " + quantity + " — " + "KES " + (product.price * quantity).toLocaleString("en-KE")
  );
  return [
    "Hello " + business.shortName + ", I'd like to place an order.",
    "",
    "Name: " + details.name,
    "Contact: " + details.phone,
    "Branch: Meru",
    "Fulfilment: " + details.fulfilment,
    details.location ? "Delivery location: " + details.location : "",
    "",
    "Order:",
    ...itemLines,
    "",
    "Demo basket total (to be confirmed by the café): " + "KES " + lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0).toLocaleString("en-KE"),
    details.notes ? "Notes: " + details.notes : "",
    details.reference ? "Demo checkout reference: " + details.reference : "",
    "",
    "Please confirm actual item availability, prices, delivery fee and the final total. Thank you."
  ].filter(Boolean).join("\n");
}
