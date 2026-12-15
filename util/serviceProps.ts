import {GetStaticPaths, GetStaticProps} from "next";
import type {ServiceLandingProps} from "@/components/standalonePages/portfolioPro/serviceLanding";
import {itemPath, loadPortfolio, personWithRole, proofHref} from "@/util/portfolio";
import {alternatesOf, pagesIn, ServicePage, servicePageOf, servicePath} from "@/util/servicePages";
import {absoluteUrl} from "@/util/site";
import {serviceGraph} from "@/util/structuredData";


// getStaticPaths and getStaticProps for pages/services/[slug] and pages/fi/[slug].
export const servicePaths = (lang: ServicePage["lang"]): GetStaticPaths => () => ({
  paths: pagesIn(lang).map((p) => ({params: {slug: p.slug}})),
  fallback: false,
})

export const serviceProps = (lang: ServicePage["lang"]): GetStaticProps<ServiceLandingProps> => async ({params}) => {
  const page = servicePageOf(lang, String(params?.slug))
  if (!page) return {notFound: true}
  const {projects, people} = await loadPortfolio()
  const person = page.person ? personWithRole(people, page.person.role) : undefined
  const twin = page.twin ? servicePageOf(lang === "fi" ? "en" : "fi", page.twin) : undefined
  const linkTo = (p: ServicePage) => ({name: p.name, href: servicePath(p)})
  return {
    props: {
      page,
      path: servicePath(page),
      proof: proofHref(page, projects) ?? null,
      person: person ? itemPath('people', person) : null,
      others: pagesIn(lang).filter((p) => p !== page).map(linkTo),
      twin: twin ? linkTo(twin) : null,
      alternates: alternatesOf(page),
      jsonLd: serviceGraph(page, person ? {url: absoluteUrl(itemPath('people', person)), name: person.title, jobTitle: person.subtitle} : undefined),
    },
    revalidate: 300,
  }
}
