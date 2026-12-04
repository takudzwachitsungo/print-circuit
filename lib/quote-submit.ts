import { isLocalHostname, relaySubmission, type RelayResult } from "./client-mail";
import { formatQuoteItems, shouldUseFallback, type QuoteRequest } from "./quote";

function deliverViaClientRelays(data: QuoteRequest): Promise<RelayResult> {
  const { items, ...rest } = data;
  const details = [items?.length ? formatQuoteItems(items) : "", rest.details]
    .filter(Boolean)
    .join("\n\n");

  return relaySubmission({
    emailJs: { ...rest, details },
    formSubmit: {
      name: rest.name,
      email: rest.email,
      _replyto: rest.email,
      phone: rest.phone,
      service: rest.service,
      _subject: `Quote request: ${rest.service} — ${rest.name}`,
      message: details || "(no extra message)",
    },
  });
}

export type QuoteSubmitResult =
  | { ok: true; delivered: boolean }
  | { ok: false; error: string };

/**
 * Posts a quote request to /api/quote first, falling back to EmailJS or
 * FormSubmit if server mail is unconfigured or a 5xx/network error occurs.
 */
export async function submitQuoteRequest(payload: QuoteRequest): Promise<QuoteSubmitResult> {
  try {
    const res = await fetch("/api/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const deliveredHeader = res.headers.get("X-Mail-Delivered");
    if (res.ok && (deliveredHeader !== "false" || isLocalHostname())) {
      return { ok: true, delivered: true };
    }
    if (res.ok || shouldUseFallback(res.status)) {
      const relay = await deliverViaClientRelays(payload);
      if (relay.sent) return { ok: true, delivered: true };
      if (res.ok) {
        return {
          ok: false,
          error: relay.reason || "Direct mail delivery is unavailable right now.",
        };
      }
    }
    const body = await res.json().catch(() => ({}));
    return {
      ok: false,
      error: typeof body.error === "string" ? body.error : "Something went wrong.",
    };
  } catch {
    if (shouldUseFallback(null)) {
      const relay = await deliverViaClientRelays(payload);
      if (relay.sent) return { ok: true, delivered: true };
    }
    return { ok: false, error: "We couldn't reach the server." };
  }
}
