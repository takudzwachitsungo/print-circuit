import { getProduct, type Product } from "./products";
import type { BasketItem } from "./basket";

export const VAT_RATE = 0.15;

export type DeliveryMethodId = "collect" | "harare" | "nationwide";

export interface DeliveryOption {
  id: DeliveryMethodId;
  label: string;
  costLabel: string;
}

export const DELIVERY_OPTIONS: readonly DeliveryOption[] = [
  { id: "collect", label: "Collect in Harare (61 Mendel Rd, Avondale)", costLabel: "Free" },
  { id: "harare", label: "Harare delivery", costLabel: "Free" },
  { id: "nationwide", label: "Nationwide courier", costLabel: "To be quoted" },
] as const;

export interface ParsedProductPrice {
  unitPrice: number | null;
  isStartingPrice: boolean;
  displayUnitPrice: string;
}

export interface QuotationLine {
  slug: string;
  name: string;
  description: string;
  option?: string;
  note?: string;
  qty: number;
  unit: string;
  unitPrice: number | null;
  isStartingPrice: boolean;
  displayUnitPrice: string;
  lineTotal: number | null;
  displayLineTotal: string;
  image?: string;
}

export interface ClientQuoteDetails {
  name: string;
  company?: string;
  email: string;
  phone: string;
  notes?: string;
}

export interface QuotationDocumentData {
  quoteNumber: string;
  datePrepared: string;
  preparedBy: string;
  client: ClientQuoteDetails;
  delivery: DeliveryOption;
  lines: QuotationLine[];
  subtotal: number;
  salesTax: number;
  discount: number;
  grandTotal: number;
  hasUnpricedItems: boolean;
  hasEstimatedPrices: boolean;
}

export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatUsd(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

/**
 * Extracts a numeric USD base unit price from catalogue price strings such as
 * "$60.00", "From $15.00", or "$85.00 – $350.00". Unpriced items return null.
 */
export function parseProductPrice(price?: string): ParsedProductPrice {
  if (!price) {
    return {
      unitPrice: null,
      isStartingPrice: false,
      displayUnitPrice: "On request",
    };
  }

  const trimmed = price.trim();
  const match = trimmed.match(/\$(\d+(?:\.\d{1,2})?)/);
  if (!match) {
    return {
      unitPrice: null,
      isStartingPrice: false,
      displayUnitPrice: "On request",
    };
  }

  const numeric = roundCurrency(Number(match[1]));
  const isRangeOrFrom = /^from\b/i.test(trimmed) || /[–-]/.test(trimmed);

  return {
    unitPrice: numeric,
    isStartingPrice: isRangeOrFrom,
    displayUnitPrice: isRangeOrFrom ? `From ${formatUsd(numeric)}` : formatUsd(numeric),
  };
}

function buildLineDescription(product: Product, item: BasketItem): string {
  const parts = [product.name];
  if (item.option) parts.push(`Option: ${item.option}`);
  if (item.note?.trim()) parts.push(`Spec: ${item.note.trim()}`);
  return parts.join(" — ");
}

export function buildQuotationLine(item: BasketItem): QuotationLine | null {
  const product = getProduct(item.slug);
  if (!product) return null;

  const parsed = parseProductPrice(product.price);
  const lineTotal =
    parsed.unitPrice === null ? null : roundCurrency(parsed.unitPrice * item.qty);

  return {
    slug: product.slug,
    name: product.name,
    description: buildLineDescription(product, item),
    ...(item.option ? { option: item.option } : {}),
    ...(item.note?.trim() ? { note: item.note.trim() } : {}),
    qty: item.qty,
    unit: "pcs / unit",
    unitPrice: parsed.unitPrice,
    isStartingPrice: parsed.isStartingPrice,
    displayUnitPrice: parsed.displayUnitPrice,
    lineTotal,
    displayLineTotal: lineTotal === null ? "On request" : formatUsd(lineTotal),
    ...(product.image ? { image: product.image } : {}),
  };
}

export function generateQuoteNumber(date: Date = new Date()): string {
  const yy = String(date.getFullYear()).slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const suffix = String(Math.floor(100 + Math.random() * 900));
  return `PC${yy}${mm}${dd}-${suffix}`;
}

export function formatQuoteDate(date: Date = new Date()): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function buildQuotationDocument({
  basketItems,
  client,
  deliveryId,
  quoteNumber,
  datePrepared,
}: {
  basketItems: BasketItem[];
  client: ClientQuoteDetails;
  deliveryId: DeliveryMethodId;
  quoteNumber?: string;
  datePrepared?: string;
}): QuotationDocumentData {
  const lines = basketItems
    .map(buildQuotationLine)
    .filter((line): line is QuotationLine => line !== null);

  const subtotal = roundCurrency(
    lines.reduce((sum, line) => sum + (line.lineTotal ?? 0), 0),
  );
  const salesTax = roundCurrency(subtotal * VAT_RATE);
  const discount = 0;
  const grandTotal = roundCurrency(subtotal + salesTax - discount);

  const delivery =
    DELIVERY_OPTIONS.find((option) => option.id === deliveryId) ?? DELIVERY_OPTIONS[0];

  return {
    quoteNumber: quoteNumber ?? generateQuoteNumber(),
    datePrepared: datePrepared ?? formatQuoteDate(),
    preparedBy: "PrintCircuit",
    client,
    delivery,
    lines,
    subtotal,
    salesTax,
    discount,
    grandTotal,
    hasUnpricedItems: lines.some((l) => l.unitPrice === null),
    hasEstimatedPrices: lines.some((l) => l.isStartingPrice),
  };
}
