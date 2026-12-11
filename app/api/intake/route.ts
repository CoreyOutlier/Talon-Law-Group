import { NextResponse } from "next/server";

/* ---------------------------------------------------------------------------
 * Intake endpoint.
 *
 * Leads route to the first destination that is configured:
 *   INTAKE_WEBHOOK_URL                  any endpoint (Zapier, Make, a CRM)
 *   RESEND_API_KEY + INTAKE_EMAIL_TO    email through Resend
 *     INTAKE_EMAIL_FROM                 sender, on a domain verified in Resend
 *
 * With no destination set, the endpoint returns 503 so the form shows the
 * "please call" message instead of telling a prospect we received a lead
 * that went nowhere.
 * ------------------------------------------------------------------------- */

export const runtime = "nodejs";

type Payload = Record<string, string>;

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  if (!body.name?.trim() || !body.phone?.trim()) {
    return NextResponse.json({ ok: false, error: "missing_contact" }, { status: 400 });
  }

  // Basic honeypot / size guard
  const serialised = JSON.stringify(body);
  if (serialised.length > 8000) {
    return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });
  }

  const record = {
    ...body,
    receivedAt: new Date().toISOString(),
    userAgent: req.headers.get("user-agent") ?? "",
    referer: req.headers.get("referer") ?? "",
  };

  const webhook = process.env.INTAKE_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!res.ok) throw new Error(`webhook ${res.status}`);
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("[intake] webhook failed", err, record);
      return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
    }
  }

  const resendKey = process.env.RESEND_API_KEY;
  const emailTo = process.env.INTAKE_EMAIL_TO;
  const emailFrom = process.env.INTAKE_EMAIL_FROM;
  if (resendKey && emailTo && emailFrom) {
    const labels: [string, string][] = [
      ["Name", "name"],
      ["Phone", "phone"],
      ["Email", "email"],
      ["What happened", "incident"],
      ["When", "when"],
      ["Anyone hurt", "injured"],
      ["Seen a doctor", "treated"],
      ["Has a lawyer", "represented"],
      ["Anything we should know", "detail"],
    ];
    const lines = labels.map(([label, key]) => `${label}: ${(body[key] ?? "").toString().trim() || "-"}`);
    lines.push("", `Received: ${record.receivedAt}`, `Page: ${record.referer || "-"}`);
    const replyTo = body.email?.trim();

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: emailFrom,
          to: emailTo.split(",").map((a) => a.trim()).filter(Boolean),
          subject: `New case inquiry: ${body.name.trim()}`,
          text: lines.join("\n"),
          ...(replyTo ? { reply_to: replyTo } : {}),
        }),
      });
      if (!res.ok) throw new Error(`resend ${res.status}`);
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("[intake] email failed", err, record);
      return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
    }
  }

  console.error("[intake] No destination configured. Lead not delivered:", record);
  return NextResponse.json({ ok: false, error: "no_destination_configured" }, { status: 503 });
}
