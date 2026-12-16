import {ProLayout} from "@/components/standalonePages/portfolioPro/layout";
import {Landing, ServiceProof} from "@/components/standalonePages/portfolioPro/landing";
import {GetStaticProps} from "next";
import {itemPath, loadPortfolio, personWithRole, RelatedItem} from "@/util/portfolio";
import {Member, portfolioGraph} from "@/util/structuredData";
import {absoluteUrl, org, plainRole, services} from "@/util/site";
import {pagesIn, servicePath} from "@/util/servicePages";


type Props = {caseStudies: RelatedItem[], team: RelatedItem[], services: ServiceProof[], finnish: {name: string, href: string}[], members: Member[]}

const title = "Software consultancy in Oulu and Helsinki · az.sh"
// Under 155 characters, so search results show all of it.
const description = "az.sh Oy builds and runs software end to end from Oulu and Helsinki: DeFi protocols, Go and Next.js SaaS, "
  + "embedded systems, cloud, QA and design."

const ProLanding = ({caseStudies, team, services, finnish, members}: Props) => (
  <ProLayout title={title} description={description} jsonLd={portfolioGraph(title, description, members)} markdownPath={"/portfolio.md"}>
    <Landing caseStudies={caseStudies} team={team} services={services} finnish={finnish}/>
  </ProLayout>
)

export const getStaticProps: GetStaticProps<Props> = async () => {
  const {projects, people} = await loadPortfolio()
  // Each service links to the case study that proves it; one whose case study
  // is missing from the API links to the team instead.
  const withProof: ServiceProof[] = services.map((s): ServiceProof => {
    const project = "project" in s.evidence ? projects[s.evidence.project] : undefined
    const person = "role" in s.evidence ? personWithRole(people, s.evidence.role) : undefined
    const proof = project ? {label: `${shortTitle(project.title)} case study`, href: itemPath('projects', project), external: false}
      : "page" in s.evidence ? {label: `More about ${s.name.toLowerCase()}`, href: s.evidence.page, external: false}
      : person ? {label: `${person.title}'s profile`, href: itemPath('people', person), external: false}
      : "url" in s.evidence ? {label: "This site's source code", href: s.evidence.url, external: true}
      : {label: "The team", href: "/portfolio/people", external: false}
    // Two services can share a case study; screen readers list links by name, so each gets its own.
    const ariaLabel = `${proof.label} (evidence for ${s.name})`
    return {name: s.name, proof: {...proof, ariaLabel}, detail: `${s.detail.charAt(0).toUpperCase()}${s.detail.slice(1)}.`}
  })
  return {
    props: {caseStudies: Object.values(projects).map((p) => ({
        id: p.id, title: p.title, subtitle: p.subtitle ?? null, icon: p.icon, href: itemPath('projects', p),
        // The first sentence of the card summary on /projects: a reason to click.
        summary: firstSentence(p.description),
      })),
      team: Object.values(people).map((p) => ({
        id: p.id, title: p.title, subtitle: p.subtitle ?? null, icon: p.icon, href: itemPath('people', p),
      })),
      services: withProof,
      finnish: pagesIn("fi").map((p) => ({name: p.name, href: servicePath(p)})),
      members: Object.values(people).map((p) => ({url: absoluteUrl(itemPath('people', p)), name: p.title, jobTitle: plainRole(p.subtitle) ?? null}))},
    revalidate: 300,
  }
}

// "DeFi Protocol Engineering & Operations" → "DeFi Protocol Engineering": every
// proof link in "What we do" reads at about the same length.
const shortTitle = (title: string) => title.split(/[:,]/)[0].trim().split(" ").slice(0, 3).join(" ").replace(/\s*[&·-]$/, "")

const firstSentence = (text?: string | null) =>
  text ? (text.replace(/\s+/g, " ").trim().match(/^.+?[.!?](?=\s|$)/)?.[0] ?? text) : null

export default ProLanding
