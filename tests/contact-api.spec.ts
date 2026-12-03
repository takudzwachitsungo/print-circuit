import { test, expect } from "@playwright/test";

test("contact API accepts a valid message", async ({ request }) => {
  const res = await request.post("/api/contact", {
    data: {
      name: "Test User",
      email: "test@example.com",
      subject: "Business cards inquiry",
      message: "Hi Print Circuit, what is the turnaround for 500 business cards?",
    },
  });
  expect(res.status()).toBe(200);
  expect(res.headers()["x-mail-delivered"]).toMatch(/^(true|false)$/);
  expect(await res.json()).toEqual({ ok: true });
});

test("contact API rejects an invalid message", async ({ request }) => {
  const res = await request.post("/api/contact", {
    data: { name: "", email: "bad", subject: "", message: "" },
  });
  expect(res.status()).toBe(400);
  const body = await res.json();
  expect(body.ok).toBe(false);
  expect(typeof body.error).toBe("string");
});
