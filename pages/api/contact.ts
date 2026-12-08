import type {NextApiRequest, NextApiResponse} from "next";
import {checkEnquiry, enquirySubject, enquiryText} from "@/util/contact";
import {org} from "@/util/site";


// The contact form's endpoint: checks the enquiry and emails it to the
// company inbox through Resend (https://resend.com/docs/api-reference/emails/send-email).
// Server-only environment (set in Vercel for Production and Preview):
//   RESEND_API_KEY   the API key; without it the endpoint answers 503 and the form shows the email address
//   CONTACT_FROM     a sender on a domain verified in Resend, e.g. "az.sh website <form@azsh.fi>"
//   CONTACT_TO       where enquiries go; defaults to the public address in util/site.ts
//   CONTACT_DRY_RUN  "1" logs the enquiry instead of sending it (local testing)
export const config = {api: {bodyParser: {sizeLimit: "32kb"}}}

// Best effort per server instance: enough to stop one client flooding the inbox.
const recent = new Map<string, number[]>()
const windowMs = 10 * 60 * 1000
const maxPerWindow = 5

const limited = (ip: string) => {
  const now = Date.now()
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < windowMs)
  hits.push(now)
  recent.set(ip, hits)
  if (recent.size > 5000) recent.clear()
  return hits.length > maxPerWindow
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Cache-Control", "no-store")
  res.setHeader("X-Robots-Tag", "noindex")
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST")
    return res.status(405).json({error: "method-not-allowed"})
  }
  const ip = String(req.headers["x-forwarded-for"] ?? req.socket.remoteAddress ?? "").split(",")[0].trim()
  if (limited(ip)) return res.status(429).json({errors: {form: "Too many messages. Please email us instead."}})

  const checked = checkEnquiry(req.body)
  // Bots get a quiet success, so they learn nothing; nothing is sent.
  if (!checked.ok && checked.spam) return res.status(200).json({ok: true})
  if (!checked.ok) return res.status(400).json({errors: checked.errors})

  const {enquiry} = checked
  const message = {
    from: process.env.CONTACT_FROM ?? "",
    to: [process.env.CONTACT_TO || org.email],
    reply_to: enquiry.email,
    subject: enquirySubject(enquiry),
    text: enquiryText(enquiry),
  }

  if (process.env.CONTACT_DRY_RUN === "1") {
    console.log("[contact] dry run\n", JSON.stringify(message, null, 2))
    return res.status(200).json({ok: true})
  }
  if (!process.env.RESEND_API_KEY || !message.from) {
    console.error("[contact] RESEND_API_KEY or CONTACT_FROM is not set; enquiry not sent")
    return res.status(503).json({error: "not-configured"})
  }

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {"authorization": `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json"},
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(10_000),
    })
    if (!r.ok) {
      console.error("[contact] Resend answered", r.status, (await r.text()).slice(0, 500))
      return res.status(502).json({error: "send-failed"})
    }
    return res.status(200).json({ok: true})
  } catch (e) {
    console.error("[contact] send failed", e)
    return res.status(502).json({error: "send-failed"})
  }
}
