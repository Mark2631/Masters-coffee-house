import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { deliveryFeeDemo, products } from "@/lib/data";

export const runtime = "nodejs";

type DemoPaymentLine = {
  productId?: string;
  quantity?: number;
};

type DemoPaymentRequest = {
  method?: string;
  lines?: DemoPaymentLine[];
  phone?: string;
  customerName?: string;
  fulfilment?: string;
};

export async function POST(request: Request) {
  let payload: DemoPaymentRequest;
  try {
    payload = await request.json() as DemoPaymentRequest;
  } catch {
    return NextResponse.json({ error: "Invalid checkout request." }, { status: 400 });
  }

  if (!["mpesa-demo", "pay-at-cafe"].includes(String(payload.method))) {
    return NextResponse.json({ error: "Choose an available demo payment method." }, { status: 400 });
  }

  if (String(payload.customerName || "").trim().length < 2) {
    return NextResponse.json({ error: "Enter the customer's name." }, { status: 400 });
  }

  const cleanPhone = String(payload.phone || "").replace(/[\s-]/g, "");
  if (!/^(?:\+?254|0)\d{9}$/.test(cleanPhone)) {
    return NextResponse.json({ error: "Enter a valid Kenyan phone number." }, { status: 400 });
  }

  if (!Array.isArray(payload.lines) || payload.lines.length < 1 || payload.lines.length > 30) {
    return NextResponse.json({ error: "Your basket is empty or contains too many different items." }, { status: 400 });
  }

  const orderLines: Array<{ productId: string; quantity: number }> = [];
  const seen = new Set<string>();
  let subtotal = 0;

  for (const line of payload.lines) {
    const productId = String(line?.productId || "");
    const quantity = Number(line?.quantity);
    const product = products.find((item) => item.id === productId);

    if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 30 || seen.has(productId)) {
      return NextResponse.json({ error: "One or more basket items are invalid. Please review your order." }, { status: 400 });
    }

    seen.add(productId);
    orderLines.push({ productId, quantity });
    subtotal += product.price * quantity;
  }

  const fulfilment = payload.fulfilment === "Delivery" ? "Delivery" : "Pickup";
  const deliveryFee = fulfilment === "Delivery" ? deliveryFeeDemo : 0;
  const amount = subtotal + deliveryFee;

  if (!Number.isFinite(amount) || amount <= 0 || amount > 100000) {
    return NextResponse.json({ error: "The demo order total is outside the supported range." }, { status: 400 });
  }

  const reference = "MST-DEMO-" + randomBytes(3).toString("hex").toUpperCase();
  const methodMessage = payload.method === "mpesa-demo"
    ? "Simulated M-Pesa checkout completed for presentation. No STK push was sent and no money moved."
    : "Pay-at-café demo order prepared. No payment was collected.";

  return NextResponse.json({
    reference,
    status: "SIMULATED",
    message: methodMessage,
    actualPaymentProcessed: false,
    amount,
    subtotal,
    deliveryFee,
    fulfilment,
    orderLines
  }, { status: 200, headers: { "Cache-Control": "no-store" } });
}
