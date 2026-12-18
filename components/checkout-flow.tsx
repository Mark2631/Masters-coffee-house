"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { activeBranch, deliveryFeeDemo, formatKES, getProduct } from "@/lib/data";
import { useStore } from "@/components/store-provider";
import { buildProductOrderMessage, whatsappUrl } from "@/lib/whatsapp";

type PaymentMethod = "mpesa-demo" | "pay-at-cafe";
type CheckoutResult = { reference: string; status: string; message: string; actualPaymentProcessed: false; amount: number };

export function CheckoutFlow() {
  const { lines, hydrated, setQuantity, removeItem, clearCart } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [fulfilment, setFulfilment] = useState<"Pickup" | "Delivery">("Pickup");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("mpesa-demo");
  const [paymentPhone, setPaymentPhone] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CheckoutResult | null>(null);

  const cartLines = useMemo(() => lines.map((line) => {
    const product = getProduct(line.productId);
    return product ? { product, quantity: line.quantity } : null;
  }).filter((line): line is { product: NonNullable<ReturnType<typeof getProduct>>; quantity: number } => line !== null), [lines]);

  const subtotal = cartLines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const deliveryFee = fulfilment === "Delivery" ? deliveryFeeDemo : 0;
  const total = subtotal + deliveryFee;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (cartLines.length === 0) {
      setError("Your basket is empty. Add something from the menu first.");
      return;
    }
    if (fulfilment === "Delivery" && location.trim().length < 4) {
      setError("Add a delivery location so the team knows where to take your order.");
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/demo/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          method: payment,
          lines: cartLines.map(({ product, quantity }) => ({ productId: product.id, quantity })),
          phone: payment === "mpesa-demo" ? paymentPhone : phone,
          customerName: name,
          fulfilment
        })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "The demo checkout could not be completed.");
      setResult(payload as CheckoutResult);
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : "Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (!hydrated) return <div className="checkout-loading">Preparing your basket…</div>;

  if (result) {
    const message = buildProductOrderMessage(cartLines, {
      name,
      phone,
      fulfilment,
      location: fulfilment === "Delivery" ? location : undefined,
      notes,
      reference: result.reference,
      deliveryFee,
      total: result.amount,
      paymentMethod: payment === "mpesa-demo" ? "Simulated M-Pesa" : "Pay at café"
    });
    return (
      <section className="checkout-success">
        <div className="success-icon">✓</div>
        <span className="eyebrow">DEMO CHECKOUT COMPLETE</span>
        <h2>Your order is ready for the team.</h2>
        <p>{result.message}</p>
        <div className="receipt-card">
          <div><span>Reference</span><strong>{result.reference}</strong></div>
          <div><span>Payment method</span><strong>{payment === "mpesa-demo" ? "Simulated M-Pesa" : "Pay at café"}</strong></div>
          <div><span>Fulfilment</span><strong>{fulfilment}</strong></div>
          <div><span>Demo total</span><strong>{formatKES(result.amount)}</strong></div>
        </div>
        <a className="button button-primary success-whatsapp" href={whatsappUrl(message)} target="_blank" rel="noreferrer">Send order to Master's on WhatsApp ↗</a>
        <p className="payment-disclaimer">This was a demonstration only. No STK push, M-Pesa transaction, payment collection or reservation has taken place. The café must confirm the real order and total.</p>
        <div className="success-secondary">
          <button className="button button-outline" type="button" onClick={() => { clearCart(); setResult(null); }}>Start a new order</button>
          <Link className="text-link" href="/menu">Back to menu</Link>
        </div>
      </section>
    );
  }

  if (cartLines.length === 0) {
    return (
      <section className="empty-cart">
        <div className="empty-cart-icon">M</div>
        <span className="eyebrow">YOUR NEXT FAVOURITE IS WAITING</span>
        <h2>Your bag is taking a break.</h2>
        <p>Explore the menu, add a few favourites, then choose pickup or delivery.</p>
        <Link className="button button-primary" href="/menu">Explore the menu ↗</Link>
      </section>
    );
  }

  return (
    <div className="checkout-layout">
      <section className="checkout-form-column">
        <div className="checkout-step-heading"><span>01</span><div><h2>Your details</h2><p>Just enough to get your order to the right person.</p></div></div>
        <form id="checkoutForm" className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label><span>Your name</span><input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required maxLength={80} placeholder="Name" /></label>
            <label><span>Contact phone</span><input value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" type="tel" required maxLength={18} placeholder="07XX XXX XXX" /></label>
          </div>
          <div className="checkout-step-heading checkout-step-spaced"><span>02</span><div><h2>How would you like it?</h2><p>Choose the easiest way to enjoy Master's.</p></div></div>
          <div className="fulfilment-options">
            <button type="button" className={fulfilment === "Pickup" ? "fulfilment-option is-selected" : "fulfilment-option"} onClick={() => setFulfilment("Pickup")}>
              <span className="fulfilment-icon">↗</span><span><strong>Pickup / takeaway</strong><small>Collect from the Meru branch</small></span><i>{fulfilment === "Pickup" ? "●" : "○"}</i>
            </button>
            <button type="button" className={fulfilment === "Delivery" ? "fulfilment-option is-selected" : "fulfilment-option"} onClick={() => setFulfilment("Delivery")}>
              <span className="fulfilment-icon">⌖</span><span><strong>Delivery</strong><small>Request delivery to your location</small></span><i>{fulfilment === "Delivery" ? "●" : "○"}</i>
            </button>
          </div>
          {fulfilment === "Delivery" && <label className="delivery-location-field"><span>Delivery location</span><input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Estate, building, road or landmark" required minLength={4} maxLength={180} /></label>}
          <label className="full-field"><span>Order notes <small>Optional</small></span><textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} maxLength={500} placeholder="Anything the team should know?" /></label>

          <div className="checkout-step-heading checkout-step-spaced"><span>03</span><div><h2>Payment preference</h2><p>Try the payment simulation or settle at the café.</p></div></div>
          <div className="payment-options">
            <button type="button" className={payment === "mpesa-demo" ? "payment-option is-selected" : "payment-option"} onClick={() => setPayment("mpesa-demo")}>
              <span className="payment-mpesa">M</span><span><strong>M-Pesa · demo</strong><small>Simulate an STK Push request</small></span><i>{payment === "mpesa-demo" ? "●" : "○"}</i>
            </button>
            <button type="button" className={payment === "pay-at-cafe" ? "payment-option is-selected" : "payment-option"} onClick={() => setPayment("pay-at-cafe")}>
              <span className="payment-cash">KSh</span><span><strong>Pay at the café</strong><small>Confirm and settle on collection</small></span><i>{payment === "pay-at-cafe" ? "●" : "○"}</i>
            </button>
          </div>
          {payment === "mpesa-demo" && <label className="delivery-location-field"><span>M-Pesa phone for the simulation</span><input value={paymentPhone} onChange={(event) => setPaymentPhone(event.target.value)} type="tel" required placeholder="07XX XXX XXX" maxLength={18} /><small className="field-help">Demo only. No money will be requested or deducted.</small></label>}
          {error && <p className="checkout-error" role="alert">{error}</p>}
          <button className="button button-primary checkout-submit" type="submit" disabled={pending}>{pending ? "Preparing your demo checkout…" : payment === "mpesa-demo" ? "Simulate M-Pesa checkout ↗" : "Confirm pay-at-café order ↗"}</button>
          <p className="payment-disclaimer">This is a presentation environment. Payment simulation generates a demo reference only. No real payment is processed.</p>
        </form>
      </section>

      <aside className="order-summary">
        <div className="summary-heading"><span>YOUR SELECTION</span><b>{cartLines.reduce((sum, line) => sum + line.quantity, 0)} items</b></div>
        <div className="summary-lines">
          {cartLines.map(({ product, quantity }) => (
            <div className="summary-line" key={product.id}>
              <div className="summary-item-image"><img src={product.image} alt="" /></div>
              <div className="summary-item-copy"><strong>{product.name}</strong><small>{formatKES(product.price)} · demo price</small><div className="quantity-control"><button type="button" onClick={() => setQuantity(product.id, quantity - 1)} aria-label={"Reduce " + product.name}>−</button><span>{quantity}</span><button type="button" onClick={() => setQuantity(product.id, quantity + 1)} aria-label={"Add " + product.name}>+</button><button type="button" className="remove-line" onClick={() => removeItem(product.id)}>Remove</button></div></div>
              <strong className="summary-line-total">{formatKES(product.price * quantity)}</strong>
            </div>
          ))}
        </div>
        <div className="summary-calculation"><div><span>Subtotal</span><strong>{formatKES(subtotal)}</strong></div><div><span>Delivery <small>{fulfilment === "Delivery" ? "(demo fee)" : "(pickup)"}</small></span><strong>{deliveryFee ? formatKES(deliveryFee) : "—"}</strong></div></div>
        <div className="summary-total"><span>Demo total</span><strong>{formatKES(total)}</strong></div>
        <div className="summary-branch"><span className="summary-branch-mark">⌖</span><span><strong>Meru branch</strong><small>{activeBranch.address}</small></span></div>
        <p className="summary-disclaimer">Sample product prices and delivery fee are seeded for the demo, not a confirmed price list. The café confirms the real total before accepting your order.</p>
      </aside>
    </div>
  );
}
