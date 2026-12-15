import styles from "@/components/standalonePages/portfolioPro/pro.module.css";
import {MailIcon, ProLayout} from "@/components/standalonePages/portfolioPro/layout";
import {ContactForm} from "@/components/standalonePages/portfolioPro/contactForm";
import {CopyValue} from "@/components/standalonePages/portfolioPro/copyValue";
import {GetStaticPaths, GetStaticProps} from "next";
import Link from "next/link";
import {FiPage, fiPageOf, fiPages, fiPath, FiSection} from "@/util/fi";
import {loadPortfolio, proofHref} from "@/util/portfolio";
import {fiServiceGraph} from "@/util/structuredData";
import {org} from "@/util/site";


type Props = {page: FiPage, proof: string | null, others: {name: string, href: string}[], jsonLd: object}

const Section = ({heading, text, list}: FiSection) => (
  <>
    <h2>{heading}</h2>
    {text?.map((t) => <p key={t}>{t}</p>)}
    {list ? <ul>{list.map((l) => <li key={l}>{l}</li>)}</ul> : null}
  </>
)

// A service page in Finnish: the landing page for Finnish searches, ads and AI
// answers. The text is in util/fi.ts; the form is on the page, so a visitor can
// go from the ad to the enquiry without meeting English.
const FinnishService = ({page, proof, others, jsonLd}: Props) => (
  <ProLayout lang={"fi"} title={page.title} description={page.description} jsonLd={jsonLd} markdownPath={`${fiPath(page)}.md`}>
    <div className={styles.landing}>
      <p className={styles.eyebrow}>{org.legalName} · {page.name} · Oulu ja Helsinki</p>
      <h1 className={styles.landingLede}>{page.h1}</h1>
      <p className={styles.fiLede}>{page.lede}</p>
      <div className={styles.landingActions}>
        <a className={styles.primaryButton} href={"#yhteys"}><MailIcon/>Kerro projektista</a>
        <a className={styles.textLink} href={`mailto:${org.email}`}>{org.email}</a>
        <CopyValue value={org.telephone} label={"puhelinnumero"}/>
      </div>

      <div className={styles.prose}>
        {page.sections.map((s) => <Section key={s.heading} {...s}/>)}
        <Section heading={page.proof.heading} text={page.proof.text} list={page.proof.list}/>
        {proof ? <p>{/^https:/.test(proof)
          ? <a href={proof} target="_blank" rel="noreferrer noopener">{page.proof.linkLabel} ↗</a>
          : <Link href={proof}>{page.proof.linkLabel} →</Link>}</p> : null}
        <h2>Usein kysyttyä</h2>
        {page.faq.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
      </div>

      <section id={"yhteys"} className={styles.fiContact} aria-labelledby={"yhteys-title"}>
        <h2 id={"yhteys-title"} className={styles.pageTitle}>Kerro, mitä tarvitsette</h2>
        <ContactForm key={page.slug} defaultTopic={page.topic}/>
      </section>

      <p className={styles.serviceNote}>
        Muut palvelut suomeksi: {others.map((o, i) => <span key={o.href}>{i > 0 ? " · " : ""}<Link className={styles.textLink} href={o.href}>{o.name}</Link></span>)}
      </p>
    </div>
  </ProLayout>
)

export const getStaticPaths: GetStaticPaths = () => ({
  paths: fiPages.map((p) => ({params: {slug: p.slug}})),
  fallback: false,
})

export const getStaticProps: GetStaticProps<Props> = async ({params}) => {
  const page = fiPageOf(String(params?.slug))
  if (!page) return {notFound: true}
  const {projects} = await loadPortfolio()
  return {
    props: {
      page,
      proof: proofHref(page, projects) ?? null,
      others: fiPages.filter((p) => p !== page).map((p) => ({name: p.name, href: fiPath(p)})),
      jsonLd: fiServiceGraph(page),
    },
    revalidate: 300,
  }
}

export default FinnishService
