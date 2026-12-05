import { test, expect } from "@playwright/test";

test("hero shows headline, CTAs and 7-slide rotating services showcase", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Bringing Your Ideas to Print");

  const hero = page.getByRole("region", { name: "Introduction" });
  await expect(hero.getByRole("link", { name: "Get a Quote", exact: true })).toHaveAttribute(
    "href",
    "/contact",
  );
  await expect(
    hero.getByRole("link", { name: "Explore Our Services", exact: true }),
  ).toHaveAttribute("href", "/services");

  const carousel = hero.getByRole("region", { name: "Featured services showcase" });
  await expect(carousel).toBeVisible();
  await expect(carousel).toContainText("01 / 07");
  await expect(carousel.getByRole("link", { name: "T-Shirt Printing", exact: true })).toBeVisible();

  await carousel.getByRole("button", { name: "Next slide" }).click();
  await expect(carousel).toContainText("02 / 07");
  await expect(carousel.getByRole("link", { name: "Banner Printing", exact: true })).toBeVisible();

  await carousel.getByRole("button", { name: "Previous slide" }).click();
  await expect(carousel).toContainText("01 / 07");

  await carousel.getByRole("tab", { name: "Show Flyers & Brochures" }).click();
  await expect(carousel).toContainText("07 / 07");
  await expect(carousel.getByRole("link", { name: "Flyers & Brochures", exact: true })).toBeVisible();

  // Slider occupies major rectangular width on desktop cleanly
  const carouselBox = await carousel.boundingBox();
  expect(carouselBox?.width ?? 0).toBeGreaterThan(600);
});

test("mobile slider and white homepage have zero overflow and interactive slide bar", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);

  const carousel = page.getByRole("region", { name: "Featured services showcase" });
  await carousel.getByRole("tab", { name: "Show Website Development" }).click();
  await expect(carousel).toContainText("05 / 07");
  await expect(carousel.getByRole("link", { name: "Website Development", exact: true })).toBeVisible();
});
