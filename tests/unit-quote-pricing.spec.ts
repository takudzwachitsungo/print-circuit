import { test, expect } from "@playwright/test";
import {
  VAT_RATE,
  buildQuotationDocument,
  parseProductPrice,
} from "../lib/quote-pricing";

test("parseProductPrice handles fixed, starting, range, and unpriced values", () => {
  expect(parseProductPrice("$60.00")).toEqual({
    unitPrice: 60,
    isStartingPrice: false,
    displayUnitPrice: "$60.00",
  });

  expect(parseProductPrice("From $15.00")).toEqual({
    unitPrice: 15,
    isStartingPrice: true,
    displayUnitPrice: "From $15.00",
  });

  expect(parseProductPrice("$2.00 – $4.00")).toEqual({
    unitPrice: 2,
    isStartingPrice: true,
    displayUnitPrice: "From $2.00",
  });

  expect(parseProductPrice(undefined)).toEqual({
    unitPrice: null,
    isStartingPrice: false,
    displayUnitPrice: "On request",
  });
});

test("buildQuotationDocument computes subtotal, 15% VAT, and grand total cleanly", () => {
  const doc = buildQuotationDocument({
    basketItems: [
      { slug: "transparent-business-cards", qty: 2 }, // $60.00 x 2 = $120.00
      { slug: "flyers-brochures", qty: 1, option: "A5" }, // $20.00 x 1 = $20.00
    ],
    client: {
      name: "ICC",
      email: "icc@example.com",
      phone: "+263 77 000 0000",
    },
    deliveryId: "collect",
    quoteNumber: "PC0010",
    datePrepared: "November 11, 2026",
  });

  expect(VAT_RATE).toBe(0.15);
  expect(doc.subtotal).toBe(140);
  expect(doc.salesTax).toBe(21);
  expect(doc.discount).toBe(0);
  expect(doc.grandTotal).toBe(161);
  expect(doc.quoteNumber).toBe("PC0010");
  expect(doc.hasUnpricedItems).toBe(false);
});
