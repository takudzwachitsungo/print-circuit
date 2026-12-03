import { test, expect } from "@playwright/test";
import { resolveSalesRecipient, sendMailToSales } from "../lib/mail";

test("sales recipient is always sales@printcircuit.co.zw", () => {
  expect(resolveSalesRecipient()).toBe("sales@printcircuit.co.zw");
});

test("deprecated Gmail SMTP_USER is ignored instead of sending through gmail", async () => {
  const prevHost = process.env.SMTP_HOST;
  const prevUser = process.env.SMTP_USER;
  const prevPass = process.env.SMTP_PASS;
  const prevResend = process.env.RESEND_API_KEY;
  try {
    process.env.SMTP_HOST = "smtp.gmail.com";
    process.env.SMTP_USER = "legacy-test@gmail.com";
    process.env.SMTP_PASS = "not-used";
    delete process.env.RESEND_API_KEY;

    const result = await sendMailToSales({
      replyTo: "visitor@example.com",
      subject: "Test",
      text: "Hello",
    });
    expect(result).toEqual({ delivered: false, provider: "none" });
  } finally {
    process.env.SMTP_HOST = prevHost;
    process.env.SMTP_USER = prevUser;
    process.env.SMTP_PASS = prevPass;
    process.env.RESEND_API_KEY = prevResend;
  }
});
