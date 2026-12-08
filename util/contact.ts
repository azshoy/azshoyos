// The contact form's rules, shared by the form (components/standalonePages/
// portfolioPro/contactForm.tsx) and the endpoint (pages/api/contact.ts).
// Pure and dependency-free so tests/contact.test.mjs can run it directly.

import {services} from "./site.ts"

export const otherTopic = "Something else"
export const topics = [...services.map((s) => s.name), otherTopic]

// Where the visitor came from, as the form saw it. Kept in memory only (see
// util/tracking.ts), so it needs no consent; it travels with the enquiry.
export const sourceKeys = ["landing", "referrer", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "li_fat_id"] as const
export type Source = Partial<Record<typeof sourceKeys[number], string>>

export type Enquiry = {
  name: string
  email: string
  company: string
  topic: string
  message: string
  source: Source
}

export type FieldErrors = Partial<Record<"name" | "email" | "message" | "form", string>>

const limits = {name: 100, email: 200, company: 150, message: 5000, source: 300}
// People need longer than this to fill in the form; scripts usually do not.
export const minFillMs = 3000
const emailPattern = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/

const text = (v: unknown, max: number) => typeof v === "string" ? v.replace(/\r\n?/g, "\n").trim().slice(0, max) : ""
// One line: header-safe, used in the email subject.
const line = (v: unknown, max: number) => text(v, max).replace(/\s+/g, " ")

export type Checked = {ok: true, enquiry: Enquiry} | {ok: false, errors: FieldErrors, spam?: boolean}

// `website` is a honeypot people never see; `elapsedMs` is how long the form was open.
export const checkEnquiry = (body: unknown): Checked => {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>
  if (text(b.website, 200) !== "" || typeof b.elapsedMs !== "number" || b.elapsedMs < minFillMs) {
    return {ok: false, spam: true, errors: {form: "Something went wrong. Please email us instead."}}
  }
  const enquiry: Enquiry = {
    name: line(b.name, limits.name),
    email: line(b.email, limits.email),
    company: line(b.company, limits.company),
    topic: topics.includes(line(b.topic, 120)) ? line(b.topic, 120) : "",
    message: text(b.message, limits.message),
    source: {},
  }
  const src = (b.source && typeof b.source === "object" ? b.source : {}) as Record<string, unknown>
  for (const k of sourceKeys) {
    const v = line(src[k], limits.source)
    if (v) enquiry.source[k] = v
  }
  const errors: FieldErrors = {}
  if (!enquiry.name) errors.name = "Please tell us your name."
  if (!emailPattern.test(enquiry.email)) errors.email = "Please give an email address we can reply to."
  if (enquiry.message.length < 10) errors.message = "Please tell us a little about the work (a sentence or two)."
  return Object.keys(errors).length ? {ok: false, errors} : {ok: true, enquiry}
}

export const enquirySubject = (e: Enquiry) =>
  `Website enquiry: ${e.name}${e.company ? ` (${e.company})` : ""}${e.topic ? ` · ${e.topic}` : ""}`

export const enquiryText = (e: Enquiry) => [
  `Name: ${e.name}`,
  `Email: ${e.email}`,
  ...(e.company ? [`Company: ${e.company}`] : []),
  ...(e.topic ? [`Topic: ${e.topic}`] : []),
  "",
  e.message,
  "",
  "--",
  "Came from:",
  ...(Object.keys(e.source).length
    ? sourceKeys.filter((k) => e.source[k]).map((k) => `  ${k}: ${e.source[k]}`)
    : ["  (no landing page or campaign recorded)"]),
].join("\n")
