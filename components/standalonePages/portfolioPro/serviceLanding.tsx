import styles from "@/components/standalonePages/portfolioPro/pro.module.css";
import {MailIcon, ProLayout} from "@/components/standalonePages/portfolioPro/layout";
import {ContactForm} from "@/components/standalonePages/portfolioPro/contactForm";
import {CopyValue} from "@/components/standalonePages/portfolioPro/copyValue";
import Link from "next/link";
import type {Section as SectionText, ServicePage} from "@/util/servicePages";
import {org} from "@/util/site";


export type ServiceLandingProps = {
  page: ServicePage
  path: string
  proof: string | null
  person: string | null
  // Other service pages in the same language, and this one in the other language.
  others: {name: string, href: string}[]
  twin: {name: string, href: string} | null
  alternates: {hrefLang: string, path: string}[]
  jsonLd: object
}

const text = {
  en: {places: "Oulu and Helsinki, Finland", cta: "Tell us about your project", phone: "phone number", faq: "Common questions",
    form: "Tell us what you need", formId: "contact", others: "More services: ", twin: "Suomeksi: ", twinLang: "fi"},
  fi: {places: "Oulu ja Helsinki", cta: "Kerro projektista", phone: "puhelinnumero", faq: "Usein kysyttyä",
    form: "Kerro, mitä tarvitsette", formId: "yhteys", others: "Muut palvelut suomeksi: ", twin: "In English: ", twinLang: "en"},
}

const Section = ({heading, text, list}: SectionText) => (
  <>
    <h2>{heading}</h2>
    {text?.map((t) => <p key={t}>{t}</p>)}
    {list ? <ul>{list.map((l) => <li key={l}>{l}</li>)}</ul> : null}
  </>
)

// A service page: the landing page for searches, ads and AI answers about one
// service. The form is on the page, so a visitor can go from the ad to the
// enquiry in one place and one language.
export const ServiceLanding = ({page, path, proof, person, others, twin, alternates, jsonLd}: ServiceLandingProps) => {
  const t = text[page.lang]
  return (
  <ProLayout lang={page.lang} title={page.title} description={page.description} jsonLd={jsonLd} markdownPath={`${path}.md`} alternates={alternates}>
    <div className={styles.landing}>
      <p className={styles.eyebrow}>{org.legalName} · {page.name} · {t.places}</p>
      <h1 className={styles.landingLede}>{page.h1}</h1>
      <p className={styles.fiLede}>{page.lede}</p>
      <div className={styles.landingActions}>
        <a className={styles.primaryButton} href={`#${t.formId}`}><MailIcon/>{t.cta}</a>
        <a className={styles.textLink} href={`mailto:${org.email}`}>{org.email}</a>
        <CopyValue value={org.telephone} label={t.phone}/>
      </div>

      <div className={styles.prose}>
        {page.sections.map((s) => <Section key={s.heading} {...s}/>)}
        <Section heading={page.proof.heading} text={page.proof.text} list={page.proof.list}/>
        {proof ? <p>{/^https:/.test(proof)
          ? <a href={proof} target="_blank" rel="noreferrer noopener">{page.proof.linkLabel} ↗</a>
          : <Link href={proof}>{page.proof.linkLabel} →</Link>}</p> : null}
        {page.person ? <Section heading={page.person.heading} text={page.person.text} list={page.person.list}/> : null}
        {page.person && person ? <p><Link href={person}>{page.person.linkLabel} →</Link></p> : null}
        <h2>{t.faq}</h2>
        {page.faq.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
      </div>

      <section id={t.formId} className={styles.fiContact} aria-labelledby={"form-title"}>
        <h2 id={"form-title"} className={styles.pageTitle}>{t.form}</h2>
        <ContactForm key={page.slug} defaultTopic={page.topic}/>
      </section>

      {others.length > 0 ? <p className={styles.serviceNote}>
        {t.others}{others.map((o, i) => <span key={o.href}>{i > 0 ? " · " : ""}<Link className={styles.textLink} href={o.href}>{o.name}</Link></span>)}
      </p> : null}
      {twin ? <p className={styles.serviceNote} lang={t.twinLang}>{t.twin}<Link className={styles.textLink} href={twin.href} hrefLang={t.twinLang}>{twin.name}</Link></p> : null}
    </div>
  </ProLayout>
  )
}
