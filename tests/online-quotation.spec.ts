import { test, expect } from "@playwright/test";

test("customer can build quote, enter details, view template, and download PDF", async ({ page }) => {
  let postedBody: Record<string, unknown> | null = null;
  await page.route("**/api/quote", async (route) => {
    postedBody = route.request().postDataJSON() as Record<string, unknown>;
    await route.fulfill({ json: { ok: true } });
  });

  await page.goto("/shop/transparent-business-cards");
  await page.getByRole("button", { name: "Get instant quote (PDF)" }).click();

  await expect(page).toHaveURL(/\/quote\?step=details/);
  await expect(page.getByRole("heading", { name: "Your details for the quote" })).toBeVisible();

  // Switch back to Step 1 (Quote list) to adjust quantity and verify 15% VAT totals
  await page.getByRole("button", { name: /Back to quote list/i }).click();
  await page.getByRole("button", { name: "Increase Transparent Business Cards quantity" }).click();
  await expect(page.getByText("$120.00").first()).toBeVisible(); // Sub Total: $60 x 2
  await expect(page.getByText("$18.00")).toBeVisible(); // 15% VAT
  await expect(page.getByText("$138.00")).toBeVisible(); // Grand Total

  await page.getByRole("button", { name: /Generate quote \(PDF\)/i }).click();

  const detailsForm = page.getByRole("form", { name: "Your details for the quote" });
  await detailsForm.getByLabel(/Client Name/i).fill("ICC");
  await detailsForm.getByLabel(/Email Address/i).fill("client@example.com");
  await detailsForm.getByLabel(/Phone \/ WhatsApp/i).fill("+263 77 123 4567");
  await detailsForm.getByRole("button", { name: /Get my formal quote \(PDF\)/i }).click();

  // Step 3 formal quote preview matching Print Circuit Quotation template
  const quoteDoc = page.getByRole("article");
  await expect(quoteDoc.getByRole("heading", { name: /Print Circuit Quotation/i })).toBeVisible();
  await expect(quoteDoc.getByText("61 Mendel Avondale, Harare")).toBeVisible();
  await expect(quoteDoc.getByText(/sales@printcircuit\.co\.zw/)).toBeVisible();
  await expect(quoteDoc.getByText(/A 60% partial payment is required/i)).toBeVisible();
  await expect(quoteDoc.getByText("$138.00")).toBeVisible();

  expect(postedBody).toMatchObject({
    name: "ICC",
    email: "client@example.com",
    phone: "+263 77 123 4567",
  });

  // Clicking Download PDF triggers real .pdf file download
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Download PDF" }).click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/^Print-Circuit-Quotation-PC.*\.pdf$/);
});

test("/quote renders cleanly without mobile overflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/shop/flyers-brochures");
  await page.getByRole("button", { name: "Add to quote", exact: true }).click();
  await page.goto("/quote");
  await expect(page.getByText("Flyers & Brochures")).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(overflow).toBe(false);
});
