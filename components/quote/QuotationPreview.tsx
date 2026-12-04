"use client";

import Image from "next/image";
import { SITE } from "@/lib/site";
import { formatUsd, type QuotationDocumentData } from "@/lib/quote-pricing";

export default function QuotationPreview({ data }: { data: QuotationDocumentData }) {
  return (
    <article
      aria-label={`Quotation ${data.quoteNumber}`}
      className="mx-auto w-full max-w-[820px] overflow-hidden rounded-2xl border border-line bg-white text-[#111111] shadow-sm print:max-w-none print:rounded-none print:border-0 print:shadow-none"
    >
      {/* Template Header Banner */}
      <header className="border-b-2 border-[#3c3c3c] bg-gradient-to-b from-[#d2d5d9] via-[#e2e4e7] to-[#eef0f2] px-6 py-6 sm:px-10">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="shrink-0">
            <Image
              src="/logo.png"
              alt="Print Circuit logo"
              width={72}
              height={72}
              className="h-16 w-16 object-contain"
            />
          </div>
          <div className="flex-1 text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
              Print Circuit Quotation
            </h2>
            <p className="mt-1.5 text-xs font-semibold text-[#111111] sm:text-sm">
              61 Mendel Avondale, Harare
            </p>
            <p className="mt-0.5 text-xs font-semibold text-[#111111] sm:text-sm">
              {SITE.email} | {SITE.phones.join(" | ")}
            </p>
          </div>
          <div className="hidden w-16 sm:block" aria-hidden />
        </div>
      </header>

      <div className="px-5 py-7 sm:px-10 sm:py-8">
        {/* Metadata rows */}
        <dl className="grid gap-y-2.5 text-sm sm:grid-cols-2 sm:gap-x-8">
          <div>
            <dt className="inline font-bold">Client Name: </dt>
            <dd className="inline">
              {data.client.company
                ? `${data.client.name} (${data.client.company})`
                : data.client.name}
            </dd>
          </div>
          <div>
            <dt className="inline font-bold">Prepared By: </dt>
            <dd className="inline">{data.preparedBy}</dd>
          </div>
          <div>
            <dt className="inline font-bold">Client Phone: </dt>
            <dd className="inline">{data.client.phone}</dd>
          </div>
          <div>
            <dt className="inline font-bold">Date Prepared: </dt>
            <dd className="inline">{data.datePrepared}</dd>
          </div>
          <div>
            <dt className="inline font-bold">Quote Number: </dt>
            <dd className="inline font-semibold">{data.quoteNumber}</dd>
          </div>
          <div>
            <dt className="inline font-bold">Delivery: </dt>
            <dd className="inline">{data.delivery.label}</dd>
          </div>
          {data.client.email && (
            <div className="sm:col-span-2">
              <dt className="inline font-bold">Client Email: </dt>
              <dd className="inline">{data.client.email}</dd>
            </div>
          )}
        </dl>

        {/* Pricing Table matching attached template */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse border border-black text-sm">
            <thead>
              <tr>
                <th
                  colSpan={5}
                  className="border border-black bg-[#EC1D7E] px-4 py-2 text-center text-base font-bold text-white"
                >
                  Pricing
                </th>
              </tr>
              <tr className="bg-[#CFE2F3] text-center font-bold text-[#111111]">
                <th className="border border-black px-3 py-2 text-left">
                  Product Description
                </th>
                <th className="border border-black px-3 py-2">Quantity</th>
                <th className="border border-black px-3 py-2">Unit Price</th>
                <th className="border border-black px-3 py-2">Unit</th>
                <th className="border border-black px-3 py-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {data.lines.map((item) => (
                <tr key={`${item.slug}-${item.option ?? ""}`}>
                  <td className="border border-black px-3 py-2 text-left">
                    {item.description}
                  </td>
                  <td className="border border-black px-3 py-2 text-center">
                    {item.qty}
                  </td>
                  <td className="border border-black px-3 py-2 text-center">
                    {item.displayUnitPrice}
                  </td>
                  <td className="border border-black px-3 py-2 text-center">
                    {item.unit}
                  </td>
                  <td className="border border-black px-3 py-2 text-center font-medium">
                    {item.displayLineTotal}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-[#CFE2F3] font-bold">
                <td colSpan={4} className="border border-black px-3 py-2 text-left">
                  Sub Total
                </td>
                <td className="border border-black px-3 py-2 text-center font-normal">
                  {formatUsd(data.subtotal)}
                </td>
              </tr>
              <tr>
                <td colSpan={4} className="border border-black px-3 py-2 font-bold">
                  Sales Tax (15% VAT)
                </td>
                <td className="border border-black px-3 py-2 text-center">
                  {formatUsd(data.salesTax)}
                </td>
              </tr>
              <tr>
                <td colSpan={4} className="border border-black px-3 py-2 font-bold">
                  Discount
                </td>
                <td className="border border-black px-3 py-2 text-center">
                  {formatUsd(data.discount)}
                </td>
              </tr>
              <tr className="bg-[#EC1D7E] font-bold text-white">
                <td colSpan={4} className="border border-black px-3 py-2.5 text-left">
                  Grand Total
                </td>
                <td className="border border-black px-3 py-2.5 text-center">
                  {formatUsd(data.grandTotal)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Terms & Conditions */}
        <section className="mt-8">
          <h3 className="text-center font-display text-lg font-bold text-[#111111]">
            Terms &amp; Conditions
          </h3>
          <hr className="my-3 border-[#777777]" />
          <ul className="list-disc space-y-1.5 pl-6 text-sm text-[#111111]">
            <li>
              A 60% partial payment is required upon the delivery of the billing statement.
            </li>
            <li>This quote is valid for 30 days from the date of acceptance.</li>
            {(data.hasEstimatedPrices || data.hasUnpricedItems) && (
              <li>
                Items marked &ldquo;From …&rdquo; or &ldquo;On request&rdquo; are
                confirmed once final artwork, dimensions, and finishing specs are reviewed.
              </li>
            )}
            {data.client.notes?.trim() && (
              <li>Customer notes: {data.client.notes.trim()}</li>
            )}
          </ul>
        </section>

        <footer className="mt-10 text-center text-xs text-[#111111]">
          www.printcircuit.co.zw
        </footer>
      </div>
    </article>
  );
}
