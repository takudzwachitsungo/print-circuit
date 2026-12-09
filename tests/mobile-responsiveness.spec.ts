import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 360, height: 800 }, hasTouch: true });

test("all main routes fit 360px phone screen with zero horizontal overflow", async ({ page }) => {
  const routes = [
    "/",
    "/shop",
    "/shop/business-cards",
    "/services",
    "/services/printing",
    "/work",
    "/about",
    "/contact",
    "/quote",
    "/privacy",
  ];

  for (const route of routes) {
    await page.goto(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow, `horizontal overflow on ${route}`).toBe(false);
  }
});

test("mobile header menu, search, hero slider controls, and product add-to-quote buttons respond cleanly", async ({
  page,
}) => {
  await page.goto("/");

  // 1. Mobile pink nav bar is visible
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();

  // 2. Hamburger menu toggles cleanly
  const menuBtn = page.getByRole("button", { name: "Toggle menu" });
  await menuBtn.tap();
  await expect(menuBtn).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("link", { name: "Chat on WhatsApp →" })).toBeVisible();
  await menuBtn.tap();
  await expect(menuBtn).toHaveAttribute("aria-expanded", "false");

  // 3. Mobile search opens & submits
  await page.getByRole("button", { name: "Search products" }).tap();
  const mobileSearch = page.getByRole("searchbox", { name: "Search products" });
  await expect(mobileSearch).toBeVisible();
  await mobileSearch.fill("banner");
  await mobileSearch.press("Enter");
  await expect(page).toHaveURL(/\/shop\?q=banner/);

  // 4. Hero slider controls work & overlay CTA never collides with left/right arrows
  await page.goto("/");
  const carousel = page.getByRole("region", { name: "Featured services showcase" });
  const nextArrow = carousel.getByRole("button", { name: "Next slide" });
  const prevArrow = carousel.getByRole("button", { name: "Previous slide" });
  const pauseBtn = carousel.getByRole("button", { name: "Pause slideshow" });

  await nextArrow.tap();
  await expect(carousel).toContainText("02 / 07");
  await prevArrow.tap();
  await expect(carousel).toContainText("01 / 07");
  await pauseBtn.tap();
  await expect(carousel.getByRole("button", { name: "Resume slideshow" })).toBeVisible();

  const slideCta = carousel.getByRole("link", { name: /Shop T-Shirts/i });
  const ctaBox = await slideCta.boundingBox();
  const nextBox = await nextArrow.boundingBox();
  const prevBox = await prevArrow.boundingBox();
  expect(ctaBox).not.toBeNull();
  expect(nextBox).not.toBeNull();
  expect(prevBox).not.toBeNull();
  if (ctaBox && prevBox && nextBox) {
    // CTA button sits cleanly between left arrow and right arrow on 360px phone
    expect(ctaBox.x).toBeGreaterThanOrEqual(prevBox.x + prevBox.width - 1);
    expect(ctaBox.x + ctaBox.width).toBeLessThanOrEqual(nextBox.x + 1);
  }

  // 5. Product card "+ Add to quote" has >= 40px height, responds to tap, and opens drawer
  const firstCardAdd = page
    .getByRole("article", { name: "Business Cards", exact: true })
    .getByRole("button", { name: "+ Add to quote" });
  const addBox = await firstCardAdd.boundingBox();
  expect(addBox?.height ?? 0).toBeGreaterThanOrEqual(40);

  await firstCardAdd.tap();
  await expect(page.getByRole("button", { name: "✓ In your quote" })).toBeVisible();
  await page.getByRole("button", { name: "Quote basket, 1 item" }).tap();

  const drawer = page.getByRole("dialog", { name: "Your quote" });
  await expect(drawer).toBeVisible();
  await drawer.getByRole("link", { name: "Get instant quote (PDF)" }).tap();
  await expect(page).toHaveURL(/\/quote/);
});

test("service sticky CTA does not overlap floating WhatsApp button and contact quote buttons work on mobile", async ({
  page,
}) => {
  await page.goto("/services/printing");
  const stickyCta = page.getByRole("link", { name: "Request a quote for this" });
  const whatsappFab = page.getByRole("link", { name: "Chat with us on WhatsApp" });
  await stickyCta.scrollIntoViewIfNeeded();
  const ctaBox = await stickyCta.boundingBox();
  const fabBox = await whatsappFab.boundingBox();
  expect(ctaBox).not.toBeNull();
  expect(fabBox).not.toBeNull();
  if (ctaBox && fabBox) {
    const overlapsHorizontally =
      ctaBox.x < fabBox.x + fabBox.width && ctaBox.x + ctaBox.width > fabBox.x;
    const overlapsVertically =
      ctaBox.y < fabBox.y + fabBox.height && ctaBox.y + ctaBox.height > fabBox.y;
    expect(overlapsHorizontally && overlapsVertically).toBe(false);
  }

  // Contact page multi-step QuoteForm buttons respond properly on 360px phone
  await page.route("**/api/quote", (route) => route.fulfill({ json: { ok: true } }));
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Request a quote" });
  await form.locator("label", { hasText: "Printing Services" }).tap();
  await form.getByRole("button", { name: "Next" }).tap();
  await form.getByLabel(/Tell us about your project/i).fill("Need 500 glossy flyers for Harare event.");
  await form.getByRole("button", { name: "Next" }).tap();
  await form.getByLabel("Name", { exact: true }).fill("Mobile Tester");
  await form.getByLabel("Email", { exact: true }).fill("mobile@example.com");
  await form.getByLabel("Phone", { exact: true }).fill("+263 78 000 0000");
  await form.getByRole("button", { name: "Send request" }).tap();
  await expect(page.getByText(/Thanks — we’ve got it\./i)).toBeVisible();
});
