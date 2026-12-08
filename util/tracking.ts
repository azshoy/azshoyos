// Consent, ad and analytics tags, and lead conversions for the portfolio pages.
// Nothing here runs on the desktop at `/`: only ProLayout mounts it.
//
// Rules (Finnish Information Society Code §205, Traficom's cookie guidance,
// Google Consent Mode v2):
// - No tag loads and no tracking cookie is set before the visitor says yes.
// - "Reject" is as easy as "Accept", and the choice can be changed from the footer.
// - The choice is kept in localStorage for a year, then asked again.
// - Tags are configured by NEXT_PUBLIC_* ids. With none set, there is no banner.
import type {Source} from "@/util/contact"
import {sourceKeys} from "@/util/contact"

export const tagIds = {
  // GA4 measurement id, G-XXXXXXX: page views and lead events.
  ga: process.env.NEXT_PUBLIC_GA_ID ?? "",
  // Google Ads tag id AW-XXXXXXX and the label of its lead conversion action.
  googleAds: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "",
  googleAdsLeadLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ?? "",
  // LinkedIn Insight Tag partner id, and the id of its lead conversion.
  linkedIn: process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID ?? "",
  linkedInLeadConversion: process.env.NEXT_PUBLIC_LINKEDIN_LEAD_CONVERSION_ID ?? "",
}

export const hasAnalyticsTags = !!tagIds.ga
export const hasAdTags = !!(tagIds.googleAds || tagIds.linkedIn)
export const hasTags = hasAnalyticsTags || hasAdTags

export type Consent = {analytics: boolean, ads: boolean}
type Stored = Consent & {v: 1, at: number}

const KEY = "azsh-consent"
const maxAgeMs = 365 * 24 * 60 * 60 * 1000

export const readConsent = (): Consent | null => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "null") as Stored | null
    if (!s || s.v !== 1 || Date.now() - s.at > maxAgeMs) return null
    return {analytics: !!s.analytics, ads: !!s.ads}
  } catch {
    return null
  }
}

const writeConsent = (c: Consent) => {
  try { localStorage.setItem(KEY, JSON.stringify({...c, v: 1, at: Date.now()} satisfies Stored)) } catch {}
}

type Gtag = (...args: unknown[]) => void
type W = Window & {dataLayer?: unknown[], gtag?: Gtag, lintrk?: ((...args: unknown[]) => void) & {q?: unknown[]}, _linkedin_partner_id?: string, _linkedin_data_partner_ids?: string[]}
const w = () => window as W

const addScript = (src: string) => {
  if (document.querySelector(`script[src="${src}"]`)) return
  const s = document.createElement("script")
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

let loaded: Consent = {analytics: false, ads: false}

// Loads what the consent allows. Called once on mount with the stored choice,
// and again when the visitor chooses.
const applyConsent = (c: Consent) => {
  const win = w()
  const wantGoogle = (c.analytics && tagIds.ga) || (c.ads && tagIds.googleAds)
  if (wantGoogle && !win.gtag) {
    win.dataLayer = win.dataLayer ?? []
    // gtag queues `arguments` objects, not arrays; keep the classic form.
    // eslint-disable-next-line prefer-rest-params
    win.gtag = function () { win.dataLayer!.push(arguments) }
    win.gtag("consent", "default", {
      ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied",
    })
    win.gtag("js", new Date())
    addScript(`https://www.googletagmanager.com/gtag/js?id=${tagIds.ga || tagIds.googleAds}`)
  }
  if (win.gtag) {
    const ads = c.ads ? "granted" : "denied"
    win.gtag("consent", "update", {
      analytics_storage: c.analytics ? "granted" : "denied",
      ad_storage: ads, ad_user_data: ads, ad_personalization: ads,
    })
    // GA cookies last a year, like the consent, not GA's default two.
    if (c.analytics && tagIds.ga && !loaded.analytics) win.gtag("config", tagIds.ga, {cookie_expires: 365 * 24 * 60 * 60})
    if (c.ads && tagIds.googleAds && !loaded.ads) win.gtag("config", tagIds.googleAds)
  }
  if (c.ads && tagIds.linkedIn && !win.lintrk) {
    win._linkedin_partner_id = tagIds.linkedIn
    win._linkedin_data_partner_ids = [...(win._linkedin_data_partner_ids ?? []), tagIds.linkedIn]
    const q: unknown[] = []
    const lintrk = Object.assign((...args: unknown[]) => { q.push(args) }, {q})
    win.lintrk = lintrk
    addScript("https://snap.licdn.com/li.lms-analytics/insight.min.js")
  }
  loaded = {analytics: loaded.analytics || c.analytics, ads: loaded.ads || c.ads}
}

export const startTracking = () => {
  captureSource()
  const c = readConsent()
  if (c) applyConsent(c)
  // No valid choice (never asked, or older than a year): tag cookies must not outlive it.
  else clearTrackingCookies()
  return c
}

// Saving a "no" after a "yes" cannot unload scripts already running, so the
// page reloads without them and their first-party cookies are cleared.
export const chooseConsent = (c: Consent) => {
  const withdrawing = (loaded.analytics && !c.analytics) || (loaded.ads && !c.ads)
  writeConsent(c)
  if (withdrawing) {
    clearTrackingCookies()
    window.location.reload()
    return
  }
  applyConsent(c)
}

const clearTrackingCookies = () => {
  const host = window.location.hostname
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`]
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (!/^(_ga|_gid|_gcl|_gat|li_|_li_|lidc|bcookie|bscookie|_uet|AnalyticsSyncHistory|UserMatchHistory)/.test(name)) continue
    for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`
  }
}

// The landing page and campaign of this visit, kept in memory: client-side
// navigation keeps it, a reload or a new tab starts over. Nothing is read from or
// written to the device, so §205 consent does not apply; it is sent only with an
// enquiry the visitor submits, and the privacy notice discloses it.
// Keep it that way: never persist it, and never upload gclid or li_fat_id to the
// ad platforms (offline conversions) without ads consent.
let source: Source | null = null

const captureSource = () => {
  if (source) return
  const url = new URL(window.location.href)
  const s: Source = {landing: url.pathname}
  for (const k of sourceKeys) {
    const v = url.searchParams.get(k)
    if (v && k !== "landing" && k !== "referrer") s[k] = v.slice(0, 300)
  }
  try {
    const ref = document.referrer ? new URL(document.referrer) : null
    if (ref && ref.host !== url.host) s.referrer = ref.host
  } catch {}
  source = s
}

export const visitSource = (): Source => source ?? {}

// A sent enquiry: the conversion every ad platform optimises for.
export const trackLead = (topic: string) => {
  const win = w()
  const c = readConsent()
  if (win.gtag && c?.analytics && tagIds.ga) win.gtag("event", "generate_lead", {topic: topic || "unspecified"})
  if (win.gtag && c?.ads && tagIds.googleAds && tagIds.googleAdsLeadLabel) {
    win.gtag("event", "conversion", {send_to: `${tagIds.googleAds}/${tagIds.googleAdsLeadLabel}`})
  }
  if (win.lintrk && c?.ads && tagIds.linkedInLeadConversion) {
    win.lintrk("track", {conversion_id: Number(tagIds.linkedInLeadConversion)})
  }
}

// A click on any mailto: link: a weaker signal, reported to analytics only.
export const trackEmailClick = (event: MouseEvent) => {
  const a = (event.target as Element | null)?.closest?.("a[href^='mailto:']")
  const win = w()
  if (!a || !win.gtag || !readConsent()?.analytics || !tagIds.ga) return
  win.gtag("event", "contact_email_click", {link_url: a.getAttribute("href"), page_path: window.location.pathname})
}
