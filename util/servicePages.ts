import {enPages} from "./en.ts"
import {fiPages} from "./fi.ts"

// The service pages: one service each, with its proof and the contact form on
// the page. Finnish at /fi/<slug> (text in util/fi.ts), English at
// /services/<slug> (util/en.ts). The HTML pages, the Markdown twins, the sitemap
// and llms.txt all read them from here.

export type Section = {heading: string, text?: string[], list?: string[]}

export type ServicePage = {
  lang: "en" | "fi"
  slug: string
  // The same page in the other language, if there is one: sets hreflang both ways.
  twin?: string
  // A service name in util/site.ts: preselects the area in the contact form.
  topic: string
  // Short name for links, breadcrumbs and llms.txt.
  name: string
  title: string
  description: string
  h1: string
  lede: string
  sections: Section[]
  // The page that proves it: a portfolio API id, or an outside URL.
  proof: Section & {source: {project: string} | {url: string}, linkLabel: string}
  // The person who does this work, found by a word in their job title. Describe
  // earlier work by field, without naming employers or their clients.
  person?: Section & {role: string, linkLabel: string}
  faq: {q: string, a: string}[]
}

export const servicePages: ServicePage[] = [...enPages, ...fiPages]

export const pagesIn = (lang: ServicePage["lang"]) => servicePages.filter((p) => p.lang === lang)
export const servicePath = (p: Pick<ServicePage, "lang" | "slug">) => `/${p.lang === "fi" ? "fi" : "services"}/${p.slug}`
export const servicePageOf = (lang: ServicePage["lang"], slug: string) => pagesIn(lang).find((p) => p.slug === slug)

// hreflang entries: both languages plus the English page as the default.
export const alternatesOf = (p: ServicePage) => {
  const twin = p.twin ? servicePages.find((t) => t.lang !== p.lang && t.slug === p.twin) : undefined
  if (!twin) return []
  const en = p.lang === "en" ? p : twin
  return [...[p, twin].map((x) => ({hrefLang: x.lang as string, path: servicePath(x)})), {hrefLang: "x-default", path: servicePath(en)}]
}
