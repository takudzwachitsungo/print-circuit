"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { SITE } from "@/lib/site";
import { getProduct } from "@/lib/products";
import { itemKey, toQuoteItems, whatsappHref } from "@/lib/basket";
import {
  DELIVERY_OPTIONS,
  buildQuotationDocument,
  formatUsd,
  type ClientQuoteDetails,
  type DeliveryMethodId,
  type QuotationDocumentData,
} from "@/lib/quote-pricing";
import { formatQuoteItems } from "@/lib/quote";
import { submitQuoteRequest } from "@/lib/quote-submit";
import { downloadQuotationPdf } from "@/lib/quote-pdf";
import { useBasket } from "@/components/shop/BasketProvider";
import ProductImage from "@/components/shop/ProductImage";
import QtyInput from "@/components/shop/QtyInput";
import { buttonClass } from "@/components/ui/ButtonLink";
import QuotationPreview from "./QuotationPreview";

type StepIndex = 0 | 1 | 2;

const STEPS = [
  { id: 0 as StepIndex, num: 1, label: "Quote list" },
  { id: 1 as StepIndex, num: 2, label: "Details" },
  { id: 2 as StepIndex, num: 3, label: "Quote" },
];

const inputClass =
  "mt-1.5 w-full rounded-xl border border-line bg-base px-3.5 py-2.5 text-sm text-primary placeholder:text-muted focus:border-primary focus:outline-none";

function buildFormalQuoteWhatsAppHref(doc: QuotationDocumentData): string {
  const summaryLines = [
    `Hi Print Circuit, I just generated Online Quote *${doc.quoteNumber}* (${doc.datePrepared}).`,
    `Client: ${doc.client.company ? `${doc.client.name} (${doc.client.company})` : doc.client.name}`,
    `Delivery: ${doc.delivery.label}`,
    "",
    ...doc.lines.map(
      (line) =>
        `• ${line.name} × ${line.qty}${line.option ? ` (${line.option})` : ""} — ${line.displayLineTotal}`,
    ),
    "",
    `Sub Total: ${formatUsd(doc.subtotal)}`,
    `Sales Tax (15% VAT): ${formatUsd(doc.salesTax)}`,
    `Grand Total: ${formatUsd(doc.grandTotal)}`,
  ];
  return `${SITE.whatsapp}?text=${encodeURIComponent(summaryLines.join("\n"))}`;
}

export default function QuoteWorkspace() {
  const searchParams = useSearchParams();
  const { items, update, remove, clear } = useBasket();

  const initialWantsDetails =
    searchParams.get("step") === "details" || searchParams.has("quote");

  const [stepOverride, setStepOverride] = useState<StepIndex | null>(
    initialWantsDetails ? 1 : null,
  );
  const [deliveryId, setDeliveryId] = useState<DeliveryMethodId>("collect");
  const [client, setClient] = useState<ClientQuoteDetails>({
    name: "",
    company: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [notificationSent, setNotificationSent] = useState<boolean | null>(null);
  const [generatedQuote, setGeneratedQuote] = useState<QuotationDocumentData | null>(null);

  const liveDraft = useMemo(
    () =>
      buildQuotationDocument({
        basketItems: items,
        client,
        deliveryId,
        quoteNumber: "PREVIEW",
      }),
    [items, client, deliveryId],
  );

  const activeStep: StepIndex = generatedQuote
    ? 2
    : items.length === 0
      ? 0
      : stepOverride ?? 0;

  async function handleGenerateQuote(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;

    const cleanName = client.name.trim();
    const cleanEmail = client.email.trim();
    const cleanPhone = client.phone.trim();
    if (!cleanName || !cleanEmail || !cleanPhone) {
      setFormError("Please fill in your name, email address, and phone number.");
      return;
    }

    setFormError("");
    setSubmitting(true);

    const normalizedClient: ClientQuoteDetails = {
      name: cleanName,
      company: client.company?.trim() || undefined,
      email: cleanEmail,
      phone: cleanPhone,
      notes: client.notes?.trim() || undefined,
    };

    const doc = buildQuotationDocument({
      basketItems: items,
      client: normalizedClient,
      deliveryId,
    });

    const quoteItems = toQuoteItems(items);
    const detailsText = [
      `Online Quotation Generated: ${doc.quoteNumber}`,
      normalizedClient.company ? `Company: ${normalizedClient.company}` : "",
      `Delivery: ${doc.delivery.label}`,
      `Sub Total: ${formatUsd(doc.subtotal)}`,
      `Sales Tax (15% VAT): ${formatUsd(doc.salesTax)}`,
      `Grand Total: ${formatUsd(doc.grandTotal)}`,
      normalizedClient.notes ? `Client notes: ${normalizedClient.notes}` : "",
      "",
      formatQuoteItems(quoteItems),
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await submitQuoteRequest({
        service: `Online Quote ${doc.quoteNumber}`,
        name: normalizedClient.name,
        email: normalizedClient.email,
        phone: normalizedClient.phone,
        details: detailsText,
        items: quoteItems,
      });
      setNotificationSent(res.ok);
    } catch {
      setNotificationSent(false);
    } finally {
      setGeneratedQuote(doc);
      clear();
      setStepOverride(2);
      setSubmitting(false);
    }
  }

  async function handleDownloadPdf() {
    if (!generatedQuote) return;
    setDownloadingPdf(true);
    try {
      await downloadQuotationPdf(generatedQuote);
    } finally {
      setDownloadingPdf(false);
    }
  }

  function handleStartAnother() {
    setGeneratedQuote(null);
    setNotificationSent(null);
    setStepOverride(0);
  }

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 pb-20 pt-8 sm:px-6 lg:px-8 xl:px-10">
      {/* 3-Step Progress Stepper */}
      <nav aria-label="Quotation steps" className="mb-8 print:hidden">
        <ol className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {STEPS.map((step) => {
            const isDone = activeStep > step.id;
            const isCurrent = activeStep === step.id;
            const canClick =
              !generatedQuote && items.length > 0 && step.id < 2;

            const pillClass = isCurrent
              ? "border-primary bg-primary text-surface"
              : isDone
                ? "border-cyan/40 bg-tint-cyan text-primary"
                : "border-line bg-surface text-muted";

            const content = (
              <>
                <span
                  className={`grid h-5 w-5 place-items-center rounded-full text-xs font-bold ${
                    isCurrent
                      ? "bg-magenta text-white"
                      : isDone
                        ? "bg-cyan text-white"
                        : "bg-line text-primary"
                  }`}
                >
                  {isDone ? "✓" : step.num}
                </span>
                <span className="text-sm font-semibold">{step.label}</span>
              </>
            );

            return (
              <li key={step.id}>
                {canClick ? (
                  <button
                    type="button"
                    onClick={() => setStepOverride(step.id)}
                    className={`flex items-center gap-2 rounded-full border px-4 py-2 transition-colors hover:border-primary ${pillClass}`}
                  >
                    {content}
                  </button>
                ) : (
                  <div
                    aria-current={isCurrent ? "step" : undefined}
                    className={`flex items-center gap-2 rounded-full border px-4 py-2 ${pillClass}`}
                  >
                    {content}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Empty quote state */}
      {items.length === 0 && !generatedQuote && (
        <div className="rounded-3xl border border-line bg-surface p-8 text-center sm:p-12">
          <p className="font-display text-2xl font-medium text-primary">
            Your quote list is empty.
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Add products from the shop to calculate an itemized USD quotation and
            download a branded Print Circuit PDF quote.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className={buttonClass("primary")}>
              Browse products
            </Link>
            <Link href="/contact" className={buttonClass("outline")}>
              Request a custom quote
            </Link>
          </div>
        </div>
      )}

      {/* Step 1: Quote List + Totals */}
      {items.length > 0 && activeStep === 0 && (
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <section aria-label="Quote items" className="space-y-4 lg:col-span-8">
            <div className="hidden rounded-2xl border border-line bg-surface px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-muted md:grid md:grid-cols-12 md:gap-4">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Unit Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            <ul className="space-y-3">
              {items.map((item, idx) => {
                const product = getProduct(item.slug);
                const line = liveDraft.lines[idx];
                if (!product || !line) return null;
                const key = itemKey(item);
                return (
                  <li
                    key={key}
                    className="rounded-2xl border border-line bg-surface p-4 sm:p-5"
                  >
                    <div className="grid gap-4 md:grid-cols-12 md:items-center">
                      <div className="flex min-w-0 gap-3.5 md:col-span-6">
                        <ProductImage
                          product={product}
                          sizes="72px"
                          className="h-18 w-18 shrink-0 rounded-xl"
                        />
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/shop/${product.slug}`}
                            className="font-display text-base font-semibold text-primary hover:text-magenta"
                          >
                            {product.name}
                          </Link>
                          {item.option && (
                            <p className="mt-0.5 text-xs font-medium text-muted">
                              Option: {item.option}
                            </p>
                          )}
                          <input
                            aria-label={`${product.name} note`}
                            placeholder="Size, colours, deadline…"
                            maxLength={500}
                            value={item.note ?? ""}
                            onChange={(e) => update(key, { note: e.target.value })}
                            className="mt-2 w-full rounded-lg border border-line bg-base px-3 py-1.5 text-xs text-primary placeholder:text-muted focus:border-primary focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm md:col-span-2 md:justify-center">
                        <span className="text-xs font-medium text-muted md:hidden">
                          Unit Price
                        </span>
                        <span className="font-medium text-primary">
                          {line.displayUnitPrice}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 md:col-span-2 md:flex-col md:justify-center">
                        <span className="text-xs font-medium text-muted md:hidden">
                          Quantity
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            aria-label={`Decrease ${product.name} quantity`}
                            disabled={item.qty <= 1}
                            onClick={() => update(key, { qty: item.qty - 1 })}
                            className="grid h-8 w-8 place-items-center rounded-lg border border-line disabled:opacity-40"
                          >
                            −
                          </button>
                          <QtyInput
                            value={item.qty}
                            label={`${product.name} quantity`}
                            onCommit={(qty) => update(key, { qty })}
                          />
                          <button
                            type="button"
                            aria-label={`Increase ${product.name} quantity`}
                            onClick={() => update(key, { qty: item.qty + 1 })}
                            className="grid h-8 w-8 place-items-center rounded-lg border border-line"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 md:col-span-2 md:flex-col md:items-end">
                        <span className="font-semibold text-primary">
                          {line.displayLineTotal}
                        </span>
                        <button
                          type="button"
                          onClick={() => remove(key)}
                          aria-label={`Remove ${product.name}`}
                          className="text-xs text-muted underline hover:text-magenta"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="pt-2">
              <Link
                href="/shop"
                className="text-sm font-medium text-primary underline underline-offset-4 hover:text-magenta"
              >
                ← Add more products
              </Link>
            </div>
          </section>

          {/* Right Sidebar: Delivery & Totals */}
          <aside className="rounded-3xl border border-line bg-surface p-6 lg:col-span-4">
            <h2 className="font-display text-xl font-semibold text-primary">
              Quote Totals
            </h2>

            <fieldset className="mt-5 space-y-2.5 border-b border-line pb-5">
              <legend className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                Delivery / Collection
              </legend>
              {DELIVERY_OPTIONS.map((option) => (
                <label
                  key={option.id}
                  className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-line bg-base p-3 text-sm has-checked:border-primary"
                >
                  <span className="flex items-start gap-2.5">
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryId === option.id}
                      onChange={() => setDeliveryId(option.id)}
                      className="mt-1 accent-primary"
                    />
                    <span className="font-medium text-primary">{option.label}</span>
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-muted">
                    {option.costLabel}
                  </span>
                </label>
              ))}
            </fieldset>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Sub Total</dt>
                <dd className="font-medium text-primary">
                  {formatUsd(liveDraft.subtotal)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Sales Tax (15% VAT)</dt>
                <dd className="font-medium text-primary">
                  {formatUsd(liveDraft.salesTax)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base font-bold text-primary">
                <dt>Grand Total</dt>
                <dd className="text-magenta">{formatUsd(liveDraft.grandTotal)}</dd>
              </div>
            </dl>

            {(liveDraft.hasEstimatedPrices || liveDraft.hasUnpricedItems) && (
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Items with &ldquo;From …&rdquo; or &ldquo;On request&rdquo; show base
                estimates and are finalized after artwork &amp; sizing review.
              </p>
            )}

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => setStepOverride(1)}
                className={buttonClass("primary", "w-full")}
              >
                Generate quote (PDF) →
              </button>
              <a
                href={whatsappHref(SITE.whatsapp, toQuoteItems(items))}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("whatsapp", "w-full")}
              >
                Send quick list on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* Step 2: Client Details Form */}
      {items.length > 0 && activeStep === 1 && (
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <form
            aria-label="Your details for the quote"
            onSubmit={handleGenerateQuote}
            className="rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:col-span-8"
          >
            <h2 className="font-display text-2xl font-semibold text-primary">
              Your details for the quote
            </h2>
            <p className="mt-2 text-sm text-muted">
              Enter your details below to generate your formal Print Circuit PDF
              quotation immediately and notify our Harare sales team.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-primary">
                Client Name *
                <input
                  required
                  value={client.name}
                  onChange={(e) => setClient((c) => ({ ...c, name: e.target.value }))}
                  placeholder="e.g. Tatenda Moyo"
                  className={inputClass}
                />
              </label>

              <label className="block text-sm font-medium text-primary">
                Company / Organisation
                <input
                  value={client.company ?? ""}
                  onChange={(e) => setClient((c) => ({ ...c, company: e.target.value }))}
                  placeholder="Optional"
                  className={inputClass}
                />
              </label>

              <label className="block text-sm font-medium text-primary">
                Email Address *
                <input
                  required
                  type="email"
                  value={client.email}
                  onChange={(e) => setClient((c) => ({ ...c, email: e.target.value }))}
                  placeholder="name@company.co.zw"
                  className={inputClass}
                />
              </label>

              <label className="block text-sm font-medium text-primary">
                Phone / WhatsApp *
                <input
                  required
                  type="tel"
                  value={client.phone}
                  onChange={(e) => setClient((c) => ({ ...c, phone: e.target.value }))}
                  placeholder="+263 7..."
                  className={inputClass}
                />
              </label>
            </div>

            <label className="mt-4 block text-sm font-medium text-primary">
              Project Notes or Deadline
              <textarea
                rows={3}
                value={client.notes ?? ""}
                onChange={(e) => setClient((c) => ({ ...c, notes: e.target.value }))}
                placeholder="Any artwork instructions, delivery suburb, or deadline…"
                className={inputClass}
              />
            </label>

            {formError && (
              <p role="alert" className="mt-4 text-sm font-medium text-magenta">
                {formError}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStepOverride(0)}
                className="text-sm font-medium text-muted underline hover:text-primary"
              >
                ← Back to quote list
              </button>
              <button
                type="submit"
                disabled={submitting}
                className={buttonClass("primary")}
              >
                {submitting ? "Generating quotation…" : "Get my formal quote (PDF)"}
              </button>
            </div>
          </form>

          <aside className="rounded-3xl border border-line bg-surface p-6 lg:col-span-4">
            <h3 className="font-display text-lg font-semibold text-primary">
              Summary ({items.length} {items.length === 1 ? "item" : "items"})
            </h3>
            <ul className="mt-4 divide-y divide-line text-sm">
              {liveDraft.lines.map((line) => (
                <li
                  key={`${line.slug}-${line.option ?? ""}`}
                  className="flex justify-between gap-3 py-2.5"
                >
                  <span className="text-primary">
                    {line.name} × {line.qty}
                  </span>
                  <span className="shrink-0 font-medium text-primary">
                    {line.displayLineTotal}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Sub Total</dt>
                <dd>{formatUsd(liveDraft.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Sales Tax (15% VAT)</dt>
                <dd>{formatUsd(liveDraft.salesTax)}</dd>
              </div>
              <div className="flex justify-between font-bold text-primary">
                <dt>Grand Total</dt>
                <dd className="text-magenta">{formatUsd(liveDraft.grandTotal)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      )}

      {/* Step 3: Generated Formal Quotation & PDF Download */}
      {generatedQuote && activeStep === 2 && (
        <div className="space-y-6">
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-line bg-surface p-6 sm:flex-row sm:items-center print:hidden">
            <div>
              <h2 className="font-display text-2xl font-semibold text-primary">
                Quotation {generatedQuote.quoteNumber} is ready
              </h2>
              <p className="mt-1 text-sm text-muted">
                {notificationSent
                  ? "A copy has also been sent to our Harare sales team."
                  : "Download or print your PDF quotation below, or send it directly to us on WhatsApp."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={downloadingPdf}
                className={buttonClass("primary")}
              >
                {downloadingPdf ? "Preparing PDF…" : "Download PDF"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className={buttonClass("outline")}
              >
                Print quote
              </button>
              <a
                href={buildFormalQuoteWhatsAppHref(generatedQuote)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("whatsapp")}
              >
                Send on WhatsApp
              </a>
            </div>
          </div>

          <QuotationPreview data={generatedQuote} />

          <div className="flex flex-wrap justify-center gap-4 pt-2 print:hidden">
            <Link
              href="/shop"
              onClick={handleStartAnother}
              className="text-sm font-medium text-primary underline underline-offset-4 hover:text-magenta"
            >
              Start a new quote →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
