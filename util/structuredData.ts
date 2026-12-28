import {ItemDict} from "@/components/standalonePages/portfolio/types";
import {asPerson} from "@/components/standalonePages/portfolioPro/personSections";
import {portfolioAPIURL} from "@/components/standalonePages/portfolio/data/dataManager";
import {absoluteUrl, org, plainRole, services, siteUrl} from "@/util/site";
import {itemPath, RelatedItem, Target} from "@/util/portfolio";
import {ServicePage, servicePath} from "@/util/servicePages";


// schema.org JSON-LD. Each page emits one @graph whose nodes point at each
// other by @id: WebSite and Organization are defined once (in full on the home
// pages, as references elsewhere), and every page is a WebPage that is part of
// the WebSite, with a breadcrumb and a main entity.

type Node = {[key: string]: unknown}
type Item = ItemDict[string]

const ids = {
  org: `${siteUrl}/#organization`,
  website: `${siteUrl}/#website`,
  // The home URL is "https://azsh.fi"; its fragments get the slash like #website.
  page: (url: string) => `${url === siteUrl ? `${siteUrl}/` : url}#webpage`,
  breadcrumb: (url: string) => `${url}#breadcrumb`,
  person: (url: string) => `${url}#person`,
  article: (url: string) => `${url}#article`,
}
const ref = (id: string) => ({"@id": id})

// A team member as the company pages list them: the full Person lives on the
// person's own page under the same @id.
export type Member = {url: string, name: string, jobTitle?: string | null}
const memberNode = (m: Member): Node => ({
  "@type": "Person", "@id": ids.person(m.url), name: m.name, jobTitle: plainRole(m.jobTitle), url: m.url, worksFor: ref(ids.org),
})

const areaServed = [{"@type": "Country", name: "Finland"}, {"@type": "Place", name: "European Union"}]

// People in the portfolio, as Person ids, so the company node lists its team.
export const organizationNode = (members: Member[] = []): Node => ({
  // ProfessionalService (a LocalBusiness) carries the address and area served
  // that local and company searches read.
  "@type": ["Organization", "ProfessionalService"],
  "@id": ids.org,
  name: org.name,
  legalName: org.legalName,
  alternateName: ["azsh", "az.sh Oy"],
  url: siteUrl,
  logo: {"@type": "ImageObject", url: absoluteUrl(org.logo), width: 512, height: 512},
  image: absoluteUrl(org.ogImage),
  description: `${org.summary} ${org.howWeWork} ${org.network}`,
  slogan: org.tagline,
  foundingDate: org.foundingDate,
  identifier: {"@type": "PropertyValue", propertyID: "Y-tunnus (Finnish business ID)", value: org.businessId},
  email: org.email,
  telephone: org.telephone,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: org.email,
    telephone: org.telephone,
    availableLanguage: org.languages,
    areaServed: "FI",
    description: org.contactBrief,
  },
  address: {"@type": "PostalAddress", ...org.address},
  location: org.locations.map((name) => ({"@type": "Place", name: `${name}, Finland`})),
  areaServed,
  sameAs: org.sameAs,
  knowsAbout: services.map((s) => s.name),
  // `member`, not `employee`: the people listed include associates, and the
  // trade register's headcount must not be contradicted.
  member: members.length ? members.map((m) => ref(ids.person(m.url))) : undefined,
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    itemOffered: {"@type": "Service", name: s.name, description: s.detail, provider: ref(ids.org)},
  })),
})

const websiteNode = (): Node => ({
  "@type": "WebSite",
  "@id": ids.website,
  url: siteUrl,
  name: org.name,
  alternateName: ["azsh", "azsh.fi"],
  description: org.summary,
  inLanguage: "en",
  publisher: ref(ids.org),
})

// Pages other than the two home pages carry a short Organization node so a
// crawler that only reads one page still knows whose page it is.
const orgStub = (): Node => ({
  "@type": ["Organization", "ProfessionalService"],
  "@id": ids.org,
  name: org.name,
  legalName: org.legalName,
  url: siteUrl,
  logo: absoluteUrl(org.logo),
  identifier: {"@type": "PropertyValue", propertyID: "Y-tunnus (Finnish business ID)", value: org.businessId},
  foundingDate: org.foundingDate,
  email: org.email,
  telephone: org.telephone,
  address: {"@type": "PostalAddress", ...org.address},
  sameAs: org.sameAs,
})

// Hand-typed profile links can carry raw "ä" and the like; emit them encoded.
const httpUrls = (urls: string[]) => {
  const out = urls.flatMap((u) => { try { return /^https?:\/\//.test(u) ? [new URL(u).href] : [] } catch { return [] } })
  return out.length ? out : undefined
}

const crumbs = (url: string, trail: {name: string, path: string}[]): Node => ({
  "@type": "BreadcrumbList",
  "@id": ids.breadcrumb(url),
  itemListElement: trail.map((c, i) => ({"@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.path)})),
})

const page = (type: string, url: string, title: string, description: string | undefined, extra: Node = {}): Node => ({
  "@type": type,
  "@id": ids.page(url),
  url,
  name: title,
  description,
  inLanguage: "en",
  isPartOf: ref(ids.website),
  about: ref(ids.org),
  ...extra,
})

const graph = (...nodes: Node[]) => ({"@context": "https://schema.org", "@graph": JSON.parse(JSON.stringify(nodes)) as Node[]})

const portfolioCrumb = {name: "Portfolio", path: "/portfolio"}
const listCrumb = (target: Target) => ({name: target === 'projects' ? "Projects" : "People", path: `/portfolio/${target}`})

// Images from the API are paths; Google wants raster images, so SVGs are skipped.
const rasterImage = (src?: string | null) => {
  if (!src || /\.svg(\?|$)/i.test(src) || /\/null$/.test(src)) return undefined
  return /^https?:\/\//.test(src) ? src : `${portfolioAPIURL}${src}`
}

const allTags = (item: Item) => Object.values(item.tags ?? {}).flat().filter(Boolean)

export const homeGraph = (title: string, description: string, caseStudies: Item[], members: Member[] = []) => {
  const url = absoluteUrl("/")
  return graph(
    websiteNode(),
    {...organizationNode(members), subjectOf: caseStudies.map((c) => ref(ids.article(absoluteUrl(itemPath('projects', c)))))},
    page("WebPage", url, title, description, {mainEntity: ref(ids.org)}),
    ...members.map(memberNode),
  )
}

export const portfolioGraph = (title: string, description: string, members: Member[] = []) => {
  const url = absoluteUrl("/portfolio")
  return graph(
    websiteNode(),
    organizationNode(members),
    page("CollectionPage", url, title, description, {breadcrumb: ref(ids.breadcrumb(url)), mainEntity: ref(ids.org)}),
    crumbs(url, [portfolioCrumb]),
    ...members.map(memberNode),
  )
}

// /portfolio/contact and /portfolio/privacy: a page about the company.
export const companyPageGraph = (type: "ContactPage" | "WebPage", path: string, crumb: string, title: string, description: string) => {
  const url = absoluteUrl(path)
  return graph(
    websiteNode(),
    organizationNode(),
    page(type, url, title, description, {breadcrumb: ref(ids.breadcrumb(url)), about: ref(ids.org)}),
    crumbs(url, [portfolioCrumb, {name: crumb, path}]),
  )
}

// /services/<slug> and /fi/<slug>: one service.
export const serviceGraph = (p: ServicePage, person?: Member) => {
  const url = absoluteUrl(servicePath(p))
  return graph(
    websiteNode(),
    orgStub(),
    page("WebPage", url, p.title, p.description, {
      inLanguage: p.lang, breadcrumb: ref(ids.breadcrumb(url)), mainEntity: ref(`${url}#service`),
      ...(person ? {mentions: ref(ids.person(person.url))} : {}),
    }),
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: p.name,
      description: p.lede,
      url,
      provider: ref(ids.org),
      areaServed,
      availableChannel: {"@type": "ServiceChannel", serviceUrl: `${url}#${p.lang === "fi" ? "yhteys" : "contact"}`, availableLanguage: org.languages},
    },
    ...(person ? [memberNode(person)] : []),
    crumbs(url, [portfolioCrumb, {name: p.name, path: servicePath(p)}]),
  )
}

export const listGraph =(target: Target, items: ItemDict, title: string, description: string) => {
  const url = absoluteUrl(`/portfolio/${target}`)
  return graph(
    websiteNode(),
    orgStub(),
    page("CollectionPage", url, title, description, {
      breadcrumb: ref(ids.breadcrumb(url)),
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: Object.keys(items).length,
        itemListElement: Object.values(items).map((it, i) => {
          const itemUrl = absoluteUrl(itemPath(target, it))
          return {
            "@type": "ListItem", position: i + 1, name: it.title, url: itemUrl,
            item: ref(target === 'people' ? ids.person(itemUrl) : ids.article(itemUrl)),
          }
        }),
      },
    }),
    crumbs(url, [portfolioCrumb, listCrumb(target)]),
  )
}

export const personGraph = (item: Item, description: string) => {
  const url = absoluteUrl(itemPath('people', item))
  const p = asPerson(item)
  return graph(
    websiteNode(),
    orgStub(),
    page("ProfilePage", url, `${item.title} · az.sh`, description, {
      breadcrumb: ref(ids.breadcrumb(url)),
      mainEntity: ref(ids.person(url)),
    }),
    {
      "@type": "Person",
      "@id": ids.person(url),
      name: item.title,
      alternateName: item.alternateTitle ?? undefined,
      givenName: p?.firstName,
      familyName: p?.lastName,
      jobTitle: plainRole(item.subtitle),
      description: description.replace(/\s+/g, " ").trim(),
      image: rasterImage(item.icon),
      url,
      worksFor: ref(ids.org),
      workLocation: (p?.contact?.location ?? []).map((name) => ({"@type": "Place", name: `${name}, Finland`})),
      // Interests are hobbies, not expertise.
      knowsAbout: Object.entries(item.tags ?? {}).filter(([g]) => g !== 'interests').flatMap(([, v]) => v ?? []).filter(Boolean),
      knowsLanguage: p?.languages,
      // Profile links (LinkedIn, GitHub, homepage) come with an icon; a thesis or a
      // page of this site does not, and is not the person.
      sameAs: httpUrls((p?.links ?? []).filter((l) => l.icon).map((l) => l.url)),
    },
    crumbs(url, [portfolioCrumb, listCrumb('people'), {name: item.title, path: itemPath('people', item)}]),
  )
}

export const projectGraph = (item: Item, description: string, team: RelatedItem[]) => {
  const url = absoluteUrl(itemPath('projects', item))
  const image = Object.values(item.mainTextImages ?? {}).map(rasterImage).find(Boolean) ?? rasterImage(item.icon)
  return graph(
    websiteNode(),
    orgStub(),
    page("WebPage", url, `${item.title} · az.sh`, description, {
      breadcrumb: ref(ids.breadcrumb(url)),
      mainEntity: ref(ids.article(url)),
      primaryImageOfPage: image,
    }),
    {
      "@type": "Article",
      "@id": ids.article(url),
      headline: item.title,
      alternativeHeadline: item.subtitle ?? undefined,
      description: item.description,
      url,
      mainEntityOfPage: ref(ids.page(url)),
      image: image ?? absoluteUrl(org.ogImage),
      keywords: allTags(item).join(", "),
      inLanguage: "en",
      // The company wrote the case study; the team did the work.
      author: ref(ids.org),
      publisher: ref(ids.org),
      contributor: team.map((t) => {
        const personUrl = absoluteUrl(t.href)
        return {"@type": "Person", "@id": ids.person(personUrl), name: t.title, jobTitle: plainRole(t.subtitle), url: personUrl}
      }),
    },
    crumbs(url, [portfolioCrumb, listCrumb('projects'), {name: item.title, path: itemPath('projects', item)}]),
  )
}
