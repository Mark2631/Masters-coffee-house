import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type DemoPaymentRequest = {
  method?: string;
  amount?: number;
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

  const amount = Number(payload.amount);
  if (!Number.isFinite(amount) || amount <= 0 || amount > 100000) {
    return NextResponse.json({ error: "Enter a valid demo order total." }, { status: 400 });
  }

  if (!["mpesa-demo", "pay-at-cafe"].includes(String(payload.method))) {
    return NextResponse.json({ error: "Choose an available demo payment method." }, { status: 400 });
  }

  if (String(payload.customerName || "").trim().length < 2) {
    return NextResponse.json({ error: "Enter the customer's name." }, { status: 400 });
  }

  if (payload.method === "mpesa-demo" && !/^(?:\+?254|0)\d{9}$/.test(String(payload.phone || "").replace(/[\s-]/g, ""))) {
    return NextResponse.json({ error: "Enter a valid Kenyan phone number for the simulation." }, { status: 400 });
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
    fulfilment: payload.fulfilment === "Delivery" ? "Delivery" : "Pickup"
  }, { status: 200, headers: { "Cache-Control": "no-store" } });
}
