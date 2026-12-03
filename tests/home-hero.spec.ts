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
  await expect(carousel.getByRole("link", { name: /T-Shirt Printing/i })).toBeVisible();

  await carousel.getByRole("button", { name: "Next slide" }).click();
  await expect(carousel).toContainText("02 / 07");
  await expect(carousel.getByRole("link", { name: /Banner Printing/i })).toBeVisible();

  await carousel.getByRole("button", { name: "Show Flyers & Brochures" }).click();
  await expect(carousel).toContainText("07 / 07");
  await expect(carousel.getByRole("link", { name: /Flyers & Brochures/i })).toBeVisible();
});
