import { sendMailToSales } from "@/lib/mail";
import {
  formatQuoteItems,
  validateQuote,
  type QuoteRequest,
  type QuoteResponse,
} from "@/lib/quote";

async function deliverQuote(data: QuoteRequest): Promise<void> {
  await sendMailToSales({
    replyTo: data.email,
    subject: `Quote request: ${data.service} — ${data.name}`,
    text: [
      `Service: ${data.service}`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      ...(data.items?.length ? ["", "Products:", formatQuoteItems(data.items)] : []),
      "",
      data.details || "(no extra message)",
    ].join("\n"),
  });
}

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    const res: QuoteResponse = { ok: false, error: "Invalid request body." };
    return Response.json(res, { status: 400 });
  }

  const result = validateQuote(body);
  if (!result.valid) {
    const res: QuoteResponse = { ok: false, error: result.error };
    return Response.json(res, { status: 400 });
  }

  try {
    await deliverQuote(result.data);
  } catch (err) {
    // Surface the real SMTP error in the server (Vercel) logs for debugging.
    console.error("[quote] delivery failed:", err);
    const res: QuoteResponse = {
      ok: false,
      error: "We couldn't submit your request. Please try again.",
    };
    return Response.json(res, { status: 500 });
  }

  const res: QuoteResponse = { ok: true };
  return Response.json(res, { status: 200 });
}
