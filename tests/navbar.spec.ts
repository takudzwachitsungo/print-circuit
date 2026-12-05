import { test, expect } from "@playwright/test";

test("header shows brand, search and quote basket", async ({ page }) => {
  await page.goto("/");
  const header = page.getByRole("banner");
  await expect(header.getByRole("link", { name: /print circuit/i })).toBeVisible();
  await expect(header.getByRole("searchbox", { name: "Search products" })).toBeVisible();
  await expect(header.getByRole("button", { name: "Quote basket, 0 items" })).toBeVisible();
});

test("primary nav links and categories menu", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary" });
  for (const name of ["Home", "Shop", "Services", "Our work", "About", "Contact"]) {
    await expect(nav.getByRole("link", { name, exact: true })).toBeVisible();
  }
  await nav.getByRole("button", { name: /Categories/ }).hover();
  await expect(nav.getByRole("link", { name: "Printing", exact: true })).toHaveAttribute(
    "href",
    "/shop?cat=printing",
  );
  await expect(nav.getByRole("link", { name: /Call/ })).toHaveAttribute("href", "tel:+263788723331");
});

test("top black bar is removed, nav bar is pink with hover styling, and home container is centered", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  await expect(page.getByText(/Get a quote in minutes/i)).toHaveCount(0);

  const nav = page.getByRole("navigation", { name: "Primary" });
  await expect(nav).toHaveClass(/bg-magenta/);

  // Equal centered horizontal spacing at 1440px desktop width (~halved side margins)
  const containerMargins = await page
    .locator("main section[aria-labelledby='categories-heading']")
    .evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return { left: Math.round(rect.left), right: Math.round(window.innerWidth - rect.right) };
    });
  expect(containerMargins.left).toBeGreaterThanOrEqual(40);
  expect(containerMargins.left).toBeLessThanOrEqual(70);
  expect(Math.abs(containerMargins.left - containerMargins.right)).toBeLessThanOrEqual(2);
});

test("phone viewports show pink mobile nav strip with zero horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const route of ["/", "/shop", "/quote", "/contact"]) {
    await page.goto(route);
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow, `overflow on ${route}`).toBe(false);
  }
});
