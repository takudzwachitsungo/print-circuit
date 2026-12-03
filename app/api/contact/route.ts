import { formatMailHtml, sendMailToSales } from "@/lib/mail";
import { validateContactMessage, type ContactMessageResponse } from "@/lib/contact";

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    const res: ContactMessageResponse = { ok: false, error: "Invalid request body." };
    return Response.json(res, { status: 400 });
  }

  const result = validateContactMessage(body);
  if (!result.valid) {
    const res: ContactMessageResponse = { ok: false, error: result.error };
    return Response.json(res, { status: 400 });
  }

  const { name, email, subject, message } = result.data;

  let delivered = false;
  try {
    const mailResult = await sendMailToSales({
      replyTo: email,
      subject: `Website message: ${subject} — ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        "",
        message,
      ].join("\n"),
      html: formatMailHtml(
        "New website message",
        [
          ["Name", name],
          ["Email", email],
          ["Subject", subject],
        ],
        message,
      ),
    });
    delivered = mailResult.delivered;
  } catch (err) {
    console.error("[contact] delivery failed:", err);
    const res: ContactMessageResponse = {
      ok: false,
      error: "We couldn't send your message. Please try again.",
    };
    return Response.json(res, { status: 500 });
  }

  const res: ContactMessageResponse = { ok: true };
  return Response.json(res, {
    status: 200,
    headers: {
      "Cache-Control": "no-store",
      "X-Mail-Delivered": delivered ? "true" : "false",
    },
  });
}
