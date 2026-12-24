import { validateEnquiry, type Enquiry } from "@/lib/enquiry";

/** Checks an enquiry and forwards it to CONTACT_WEBHOOK_URL. It reports success only when that service accepts it. */
export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) return Response.json({ error: "too_large" }, { status: 413 });

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  const text = (key: string) => (typeof body[key] === "string" ? (body[key] as string) : "");
  const enquiry: Enquiry = { name: text("name"), email: text("email"), topic: text("topic"), message: text("message") };
  const errors = validateEnquiry(enquiry);
  if (Object.keys(errors).length) return Response.json({ error: "invalid", errors }, { status: 422 });

  // Hidden field that only automated senders fill in.
  if (text("website")) return Response.json({ error: "rejected" }, { status: 400 });

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return Response.json({ error: "not_configured" }, { status: 503 });

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...enquiry, sentAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook answered ${res.status}`);
  } catch (error) {
    console.error("Enquiry could not be delivered:", error);
    return Response.json({ error: "delivery_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
