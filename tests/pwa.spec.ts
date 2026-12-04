import fs from "node:fs";
import path from "node:path";
import { test, expect } from "@playwright/test";
import { PWA_MANIFEST } from "../lib/pwa";

const PUBLIC_DIR = path.join(process.cwd(), "public");

test("manifest.json and manifest.webmanifest match PWA spec and icons exist", async ({
  request,
}) => {
  const staticManifest = JSON.parse(
    fs.readFileSync(path.join(PUBLIC_DIR, "manifest.json"), "utf8"),
  );
  expect(staticManifest).toEqual(PWA_MANIFEST);
  expect(staticManifest.name).toBe("Print Circuit");
  expect(staticManifest.short_name).toBe("Print Circuit");
  expect(staticManifest.start_url).toBe("/");
  expect(staticManifest.scope).toBe("/");
  expect(staticManifest.display).toBe("standalone");
  expect(staticManifest.orientation).toBe("portrait");

  const [resManifest, resWebmanifest] = await Promise.all([
    request.get("/manifest.json"),
    request.get("/manifest.webmanifest"),
  ]);
  expect(resManifest.status()).toBe(200);
  expect(resWebmanifest.status()).toBe(200);
  expect(await resManifest.json()).toEqual(PWA_MANIFEST);
  expect(await resWebmanifest.json()).toEqual(PWA_MANIFEST);

  for (const icon of PWA_MANIFEST.icons ?? []) {
    const iconRes = await request.get(icon.src);
    expect(iconRes.status(), icon.src).toBe(200);
    expect(iconRes.headers()["content-type"]).toContain("image/png");
  }
});

test("service-worker.js and apple-icon are served with correct headers", async ({ request }) => {
  const sw = await request.get("/service-worker.js");
  expect(sw.status()).toBe(200);
  expect(sw.headers()["content-type"]).toContain("javascript");
  expect(sw.headers()["cache-control"]).toContain("no-store");
  const swText = await sw.text();
  expect(swText).toContain('url.pathname.startsWith("/api/")');
  expect(swText).toContain('"/offline"');

  const apple = await request.get("/icons/apple-touch-icon.png");
  expect(apple.status()).toBe(200);
  expect(apple.headers()["content-type"]).toContain("image/png");
});

test("offline fallback page renders cleanly", async ({ request }) => {
  const res = await request.get("/offline");
  expect(res.status()).toBe(200);
  const html = await res.text();
  expect(html).toContain("offline");
  expect(html).toContain("sales@printcircuit.co.zw");
});

test("head exposes PWA manifest, apple-touch-icon, and theme-color meta tags", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute(
    "href",
    "/manifest.webmanifest",
  );
  await expect(page.locator('link[rel="apple-touch-icon"]')).toBeAttached();
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#F7F5F0");
  await expect(page.locator('meta[name="apple-mobile-web-app-capable"]')).toHaveAttribute(
    "content",
    "yes",
  );
  await expect(page.locator('meta[name="apple-mobile-web-app-title"]')).toHaveAttribute(
    "content",
    "Print Circuit",
  );
});

test("service worker registers cleanly and serves cached / offline fallback", async ({
  page,
  context,
}) => {
  await page.goto("/");
  const swActive = await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    return Boolean(reg.active);
  });
  expect(swActive).toBe(true);

  await context.setOffline(true);
  await page.goto("/work/uz-event-flyer", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: /currently offline/i })).toBeVisible();
  await context.setOffline(false);
});

test("beforeinstallprompt shows Install Print Circuit App and hides once accepted", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    const ev = new Event("beforeinstallprompt", { cancelable: true }) as Event & {
      prompt: () => Promise<void>;
      userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
    };
    ev.prompt = async () => {};
    ev.userChoice = Promise.resolve({ outcome: "accepted", platform: "web" });
    window.dispatchEvent(ev);
  });

  const footerBtn = page
    .getByRole("contentinfo")
    .getByRole("button", { name: "Install Print Circuit App" });
  await expect(footerBtn).toBeVisible();
  await footerBtn.click();
  await expect(footerBtn).toBeHidden();
});

test("iOS device sees Add to Home Screen instructions without blocking popups", async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    userAgent:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
    viewport: { width: 390, height: 844 },
  });
  const page = await ctx.newPage();
  await page.goto("/");
  await page.evaluate(() => navigator.serviceWorker.ready);

  const footerBtn = page
    .getByRole("contentinfo")
    .getByRole("button", { name: "Install Print Circuit App" });
  await expect(footerBtn).toBeVisible();
  await footerBtn.click();
  await expect(page.getByText(/Add to Home Screen/i).first()).toBeVisible();
  await ctx.close();
});

test("product page includes WhatsApp share link, enquiry link, and product OG image", async ({
  page,
}) => {
  await page.goto("/shop/business-cards");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /business-cards\.jpg$/,
  );

  const shareLink = page.getByRole("link", { name: "Share on WhatsApp" });
  await expect(shareLink).toBeVisible();
  const shareHref = await shareLink.getAttribute("href");
  expect(shareHref).toContain("https://wa.me/?text=");
  const decodedShare = new URL(shareHref!).searchParams.get("text") ?? "";
  expect(decodedShare).toContain("Business Cards");
  expect(decodedShare).toContain("https://www.printcircuit.co.zw/shop/business-cards");

  const enquireLink = page.getByRole("link", { name: "Enquire on WhatsApp" });
  await expect(enquireLink).toBeVisible();
  await expect(enquireLink).toHaveAttribute("href", /^https:\/\/wa\.me\/263788723331\?text=/);
});

test("privacy policy and assetlinks.json resolve cleanly for Play Store", async ({
  request,
}) => {
  const privacy = await request.get("/privacy");
  expect(privacy.status()).toBe(200);
  const html = await privacy.text();
  expect(html).toContain("Privacy Policy");
  expect(html).toContain("sales@printcircuit.co.zw");

  const assetlinks = await request.get("/.well-known/assetlinks.json");
  expect(assetlinks.status()).toBe(200);
  expect(assetlinks.headers()["content-type"]).toContain("application/json");
  const json = await assetlinks.json();
  expect(Array.isArray(json)).toBe(true);
  expect(json[0].target.package_name).toBe("zw.co.printcircuit.twa");
  expect(json[0].target.sha256_cert_fingerprints.length).toBeGreaterThan(0);
});

test("mobile layout has no horizontal overflow across key routes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of ["/", "/shop", "/shop/business-cards", "/contact", "/offline"]) {
    await page.goto(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow, `horizontal overflow on ${route}`).toBe(false);
  }
});
