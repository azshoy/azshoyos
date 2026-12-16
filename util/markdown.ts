import {ItemDict} from "@/components/standalonePages/portfolio/types";
import {imageToken, isSectionHeading, listParts, partHeading} from "@/components/standalonePages/portfolioPro/mainText";
import {portfolioAPIURL} from "@/components/standalonePages/portfolio/data/dataManager";
import {asPerson} from "@/components/standalonePages/portfolioPro/personSections";
import {absoluteUrl, org, plainRole, Service, services} from "@/util/site";
import {pagesIn, Section, ServicePage, servicePath} from "@/util/servicePages";
import {itemPath, personWithRole, Portfolio, proofHref, RelatedItem, summaryOf, teamOf, workTagsOf} from "@/util/portfolio";


// Markdown for AI assistants and coding agents: /llms.txt (https://llmstxt.org),
// /llms-full.txt, and a .md twin of every portfolio page. Same facts as the
// HTML pages, without the markup.

type Item = ItemDict[string]

// Titles and one-liners go inside list items and link text.
const inline = (text: string) => text.replace(/\s+/g, " ").replace(/([\[\]])/g, "\\$1").trim()
const sentenceCase = (line: string) => line.charAt(0) + line.slice(1).toLowerCase()
const asset = (src: string) => /^https?:\/\//.test(src) ? src : `${portfolioAPIURL}${src}`

// The case-study text format (see mainText.tsx) rendered as Markdown.
const bodyMarkdown = (text: string, images: {[key: string]: string} = {}, top = 2) => {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean)
  const hasParts = lines.some((l) => partHeading.test(l))
  const h = (level: number) => "#".repeat(Math.min(level, 6))
  return lines.map((line) => {
    const img = line.match(imageToken)
    if (img) {
      const src = images[`{% ${img[1]} %}`] ?? images[img[1]]
      return src ? `![${inline(img[1].replace(/[_-]+/g, " "))}](${asset(src)})` : ""
    }
    if (partHeading.test(line)) return `${h(top)} ${sentenceCase(line.replace(partHeading, "").trim())}`
    if (isSectionHeading(line)) return `${h(hasParts ? top + 1 : top)} ${sentenceCase(line)}`
    const items = line.includes("·") ? listParts(line) : undefined
    if (items) return items.map((i) => `- ${i}`).join("\n")
    return line
  }).filter(Boolean).join("\n\n")
}

const link = (title: string, path: string) => `[${inline(title)}](${absoluteUrl(path)})`

const serviceLine = (s: Service, data: Portfolio) => {
  const {projects} = data
  const proof = "project" in s.evidence ? projects[s.evidence.project] : undefined
  const person = "role" in s.evidence ? personWithRole(data.people, s.evidence.role) : undefined
  const where = proof ? link(proof.title, itemPath('projects', proof))
    : "page" in s.evidence ? `[${s.name} at az.sh](${absoluteUrl(s.evidence.page)})`
    : person ? link(person.title, itemPath('people', person))
    : "url" in s.evidence ? `[${s.evidence.url.replace(/^https:\/\//, "")}](${s.evidence.url})`
    : link("the team", "/portfolio/people")
  return `- **${s.name}**: ${s.detail}. See ${where}.`
}

const header = (data: Portfolio) => [
  `# ${org.name}`,
  "",
  `> ${org.summary}`,
  "",
  org.howWeWork,
  "",
  `- Company: ${org.legalName}, business ID (Y-tunnus) ${org.businessId}, founded ${org.foundingDate}, ${org.address.addressLocality}, Finland`,
  `- Website: ${absoluteUrl("/")} (the brand is az.sh; the website is azsh.fi)`,
  `- Contact: ${org.email}, ${org.telephone}`,
  `- People: ${Object.keys(data.people).length} engineers, designers and writers listed on this site, in ${org.locations.join(" and ")}. ${org.network}`,
  `- Company profiles: ${org.sameAs.join(", ")}`,
  `- Source code of this site: ${org.repository}`,
  `- Content: built from the live portfolio API; case studies carry no publication dates yet`,
  "",
  "## Contact",
  "",
  `- Contact form: ${absoluteUrl("/portfolio/contact")} (add \`?topic=<service name>\` to preselect a service)`,
  `- Email: ${org.email}`,
  `- Phone: ${org.telephone}`,
  `- What to include: ${org.contactBrief}`,
  `- Each case study names the people who did the work; their profiles carry direct contact details where they published them.`,
  "",
  "## Services",
  "",
  ...services.map((s) => serviceLine(s, data)),
  "",
]

// "Role. Bio sentence.", without repeating the role when the bio opens with it.
const personSummary = (p: Item) => {
  const role = plainRole(p.subtitle), bio = summaryOf(p, 1)
  return role && !bio.toLowerCase().startsWith(role.toLowerCase()) ? [role, bio].filter(Boolean).join(". ") : bio || role || ""
}

const personLine = (p: Item) =>
  `- ${link(p.title, `${itemPath('people', p)}.md`)}: ${inline(personSummary(p))}`

// A service page (util/servicePages.ts) as Markdown.
export const serviceMarkdown = (p: ServicePage, {projects, people}: Portfolio, level = 1) => {
  const h = "#".repeat(level)
  const section = (s: Section) => [`${h}# ${s.heading}`, ...(s.text ?? []), s.list ? s.list.map((l) => `- ${l}`).join("\n") : ""]
  const href = proofHref(p, projects)
  const person = p.person ? personWithRole(people, p.person.role) : undefined
  const fi = p.lang === "fi"
  return [
    `${h} ${p.h1}`,
    `> ${p.lede}`,
    ...p.sections.flatMap(section),
    ...section(p.proof),
    href ? `[${p.proof.linkLabel}](${/^https:/.test(href) ? href : absoluteUrl(href)})` : "",
    ...(p.person ? section(p.person) : []),
    p.person && person ? `[${p.person.linkLabel}](${absoluteUrl(itemPath('people', person))})` : "",
    `${h}# ${fi ? "Usein kysyttyä" : "Common questions"}`,
    ...p.faq.flatMap((f) => [`**${f.q}**`, f.a]),
    level === 1
      ? `---\n\n${org.legalName} · ${fi ? "Y-tunnus" : "Business ID"} ${org.businessId} · ${org.email} · ${org.telephone} · ${fi ? "HTML-versio" : "HTML version"}: ${absoluteUrl(servicePath(p))} · ${fi ? "Sivuston hakemisto" : "Site index"}: ${absoluteUrl("/llms.txt")}\n`
      : `${fi ? "Sivu" : "Page"}: ${absoluteUrl(servicePath(p))}\n`,
  ].filter(Boolean).join("\n\n")
}

const serviceIndexLine = (p: ServicePage) => `- ${link(p.name, `${servicePath(p)}.md`)}: ${p.description}`

export const llmsTxt = (data: Portfolio) => [
  ...header(data),
  "## Case studies",
  "",
  ...Object.values(data.projects).map((p) =>
    `- ${link(p.title, `${itemPath('projects', p)}.md`)}: ${inline(p.description ?? p.subtitle ?? "")}`),
  "",
  "## People",
  "",
  ...Object.values(data.people).map(personLine),
  "",
  "## Service pages",
  "",
  ...pagesIn("en").map(serviceIndexLine),
  "",
  "## Palvelut suomeksi",
  "",
  ...pagesIn("fi").map(serviceIndexLine),
  "",
  "## Optional",
  "",
  `- ${link("Full text of every case study", "/llms-full.txt")}: one file, for loading into a context window`,
  `- ${link("Portfolio", "/portfolio")}: the same content as HTML`,
  "",
].join("\n")

export const llmsFullTxt = (data: Portfolio) => [
  ...header(data),
  "## Case studies",
  "",
  ...Object.values(data.projects).map((p) => projectMarkdown(p, teamOf(p.id, data.people), 3)),
  "## People",
  "",
  ...Object.values(data.people).map(personLine),
  "",
  "## Service pages",
  "",
  ...pagesIn("en").map((p) => serviceMarkdown(p, data, 3)),
  "## Palvelut suomeksi",
  "",
  ...pagesIn("fi").map((p) => serviceMarkdown(p, data, 3)),
].join("\n")

const footer = (path: string) => [
  "",
  "---",
  "",
  `${org.legalName} · ${org.email} · ${org.telephone} · HTML version: ${absoluteUrl(path)} · Site index: ${absoluteUrl("/llms.txt")}`,
  "",
]

export const projectMarkdown = (p: Item, team: RelatedItem[], level = 1) => {
  const h = "#".repeat(level)
  const path = itemPath('projects', p)
  return [
    `${h} ${p.title}`,
    "",
    p.subtitle ? `_${inline(p.subtitle)}_` : "",
    "",
    p.description ? `> ${inline(p.description)}` : "",
    "",
    team.length ? `Team: ${team.map((t) => `${link(t.title, t.href)}${plainRole(t.subtitle) ? ` (${inline(plainRole(t.subtitle)!)})` : ""}`).join(", ")}` : "",
    `Tags: ${Object.values(p.tags ?? {}).flat().join(", ")}`,
    `Source: ${absoluteUrl(path)}`,
    "",
    p.mainText ? bodyMarkdown(p.mainText, p.mainTextImages, level + 1) : "",
    "",
    ...(level === 1 ? footer(path) : []),
  ].filter((l, i, all) => l !== "" || all[i - 1] !== "").join("\n")
}

export const personMarkdown = (p: Item, worksOn: RelatedItem[]) => {
  const person = asPerson(p)
  const path = itemPath('people', p)
  return [
    `# ${p.title}`,
    "",
    `_${inline([plainRole(p.subtitle), "az.sh"].filter(Boolean).join(" · "))}_`,
    "",
    // The plain bio: summaryOf skips the quotes and in-jokes the page opens with.
    person?.pitch ? summaryOf(p, 20) : p.description ?? "",
    "",
    person?.contact?.location?.length ? `- Based in: ${person.contact.location.join(", ")}, Finland` : "",
    person?.languages?.length ? `- Languages: ${person.languages.join(", ")}` : "",
    `- Skills: ${workTagsOf(p).join(", ")}`,
    person?.contact?.email ? `- Email: ${person.contact.email}` : "",
    ...(person?.education ?? []).map((e) => `- Education: ${[e.degree, e.institute, e.year].filter(Boolean).join(", ")}${e.graduated ? "" : " (in progress)"}`),
    ...(p.links ?? []).map((l) => `- ${inline(l.text || l.url)}: ${l.url}`),
    "",
    worksOn.length ? "## Case studies\n\n" + worksOn.map((r) => `- ${link(r.title, r.href)}`).join("\n") : "",
    ...footer(path),
  ].filter((l, i, all) => l !== "" || all[i - 1] !== "").join("\n")
}


export const listMarkdown = (target: 'projects' | 'people', data: Portfolio) => {
  const projects = target === 'projects'
  return [
    projects ? `# Case studies by ${org.name}` : `# People at ${org.name}`,
    "",
    projects
      ? "> Selected engagements, written up in enough detail to judge the engineering behind them."
      : `> The engineers, designers and writers at ${org.name} in ${org.locations.join(" and ")}, Finland. ${org.network}`,
    "",
    ...(projects
      ? Object.values(data.projects).map((p) =>
        `- ${link(p.title, `${itemPath('projects', p)}.md`)}: ${inline(p.description ?? p.subtitle ?? "")}`)
      : Object.values(data.people).map(personLine)),
    ...footer(`/portfolio/${target}`),
  ].join("\n")
}
