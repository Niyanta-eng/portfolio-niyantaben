import { createFileRoute } from "@tanstack/react-router";

import { CONTACT_TO, contactSchema } from "@/lib/contact-schema";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_MAX;
}

export const Route = createFileRoute("/api/public/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
        if (isRateLimited(ip)) {
          return Response.json({ error: "too_many" }, { status: 429 });
        }

        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "bad_request" }, { status: 400 });
        }

        const parsed = contactSchema.safeParse(body);
        if (!parsed.success) {
          return Response.json({ error: "invalid" }, { status: 422 });
        }

        const accessKey = process.env["WEB3FORMS_ACCESS_KEY"];
        if (!accessKey) {
          console.error("WEB3FORMS_ACCESS_KEY is not set — contact message not forwarded");
          return Response.json({ error: "not_configured" }, { status: 503 });
        }

        const { name, email, subject, message } = parsed.data;

        let res: Response;
        try {
          res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: accessKey,
              to: CONTACT_TO,
              from_name: `${name} (portfolio)`,
              replyto: email,
              subject,
              message: `${message}\n\n— ${name} <${email}>`,
            }),
          });
        } catch (err) {
          console.error("contact forward threw", err);
          return Response.json({ error: "send_failed" }, { status: 502 });
        }

        const text = await res.text();
        if (!res.ok) {
          console.error("contact forward rejected", res.status, text.slice(0, 300));
          return Response.json({ error: "send_failed" }, { status: 502 });
        }

        return Response.json({ ok: true });
      },
    },
  },
});
