// The contact form's rules (util/contact.ts). Run: npm test.
import {test} from "node:test";
import assert from "node:assert/strict";
import {checkEnquiry, enquirySubject, enquiryText, minFillMs, topics} from "../util/contact.ts";

const good = {name: " Maija Meikäläinen ", email: "maija@example.fi", company: "Esimerkki Oy", topic: topics[0],
  message: "We need help running our vault contracts.", website: "", elapsedMs: minFillMs + 1,
  source: {landing: "/portfolio/projects/x", utm_source: "linkedin", evil: "dropped"}}

test("a complete enquiry passes, trimmed, with only known source keys", () => {
  const r = checkEnquiry(good)
  assert.equal(r.ok, true)
  assert.equal(r.enquiry.name, "Maija Meikäläinen")
  assert.deepEqual(r.enquiry.source, {landing: "/portfolio/projects/x", utm_source: "linkedin"})
})

test("missing name, bad email and a too-short message are field errors", () => {
  const r = checkEnquiry({...good, name: "", email: "not-an-email", message: "hi"})
  assert.equal(r.ok, false)
  assert.equal(r.spam, undefined)
  assert.deepEqual(Object.keys(r.errors).sort(), ["email", "message", "name"])
})

test("a filled honeypot or a form sent too fast is spam", () => {
  assert.equal(checkEnquiry({...good, website: "http://spam"}).spam, true)
  assert.equal(checkEnquiry({...good, elapsedMs: 200}).spam, true)
  assert.equal(checkEnquiry({...good, elapsedMs: undefined}).spam, true)
  assert.equal(checkEnquiry(null).spam, true)
})

test("an unknown topic is dropped, not trusted", () => {
  const r = checkEnquiry({...good, topic: "<script>"})
  assert.equal(r.ok, true)
  assert.equal(r.enquiry.topic, "")
})

test("the subject is one line, even when the name has line breaks", () => {
  const r = checkEnquiry({...good, name: "A\r\nBcc: x@y.z"})
  assert.equal(r.ok, true)
  assert.ok(!/[\r\n]/.test(enquirySubject(r.enquiry)))
})

test("the email body names the campaign the enquiry came from", () => {
  const text = enquiryText(checkEnquiry(good).enquiry)
  assert.match(text, /Company: Esimerkki Oy/)
  assert.match(text, /utm_source: linkedin/)
})
