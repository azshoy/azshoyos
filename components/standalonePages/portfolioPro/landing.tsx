import styles from "@/components/standalonePages/portfolioPro/pro.module.css";
import Link from "next/link";
import {CopyValue} from "@/components/standalonePages/portfolioPro/copyValue";
import {org} from "@/util/site";
import {MailIcon} from "@/components/standalonePages/portfolioPro/layout";
import {Avatar} from "@/components/standalonePages/portfolioPro/avatar";
import {keepArrows} from "@/components/standalonePages/portfolioPro/itemDetail";
import {WorkWithUs} from "@/components/standalonePages/portfolioPro/workWithUs";
import {RelatedItem} from "@/util/portfolio";


const Arrow = () => (
  <svg className={styles.landingArrow} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden={true}>
    <path d="M3 8h10M9 4l4 4-4 4"/>
  </svg>
)

const Count = ({n, singular, plural}: {n: number, singular: string, plural: string}) => (
  // Renders nothing until the fetch lands, so the card does not jump.
  <span className={styles.landingCount}>{n > 0 ? `${n} ${n === 1 ? singular : plural}` : " "}</span>
)

// A service and the page that proves it, resolved by the page from util/site.ts.
export type ServiceProof = {name: string, detail: string, proof: {label: string, ariaLabel: string, href: string, external: boolean}}

type LandingProps = {
  caseStudies: RelatedItem[]
  peopleCount: number
  services: ServiceProof[]
  howWeWork: string
}

export const Landing = ({caseStudies, peopleCount, services, howWeWork}: LandingProps) => {

  return (
    <div className={styles.landing}>
      <p className={styles.eyebrow}>{org.legalName} · software engineering and design · {org.locations.join(" and ")}, Finland</p>
      <h1 className={styles.landingLede}>
        We build and run software end to end: architecture, implementation, infrastructure and design.
      </h1>

      <div className={styles.landingActions}>
        <a className={styles.primaryButton} href={`mailto:${org.email}`}><MailIcon/>Email {org.email}</a>
        <CopyValue value={org.telephone} label={"phone number"}/>
      </div>

      {/* The proof, one click from the first screen: every case study, then the team. */}
      <section className={styles.selectedWork} aria-labelledby={"work-title"}>
        <h2 id={"work-title"} className={styles.sectionHeading}>Selected work</h2>
        <div className={styles.landingChoices}>
          {caseStudies.map((c) => (
            <Link className={styles.landingCard} href={c.href} key={c.id}>
              <Avatar src={c.icon} name={c.title} size={'sm'} kind={'project'}/>
              <span className={styles.landingCardTitle}>{c.title}</span>
              {c.subtitle ? <span className={styles.landingCardText}>{keepArrows(c.subtitle)}</span> : null}
              <span className={styles.landingCardMore}>Read case study <Arrow/></span>
            </Link>
          ))}
          <Link className={styles.landingCard} href={"/portfolio/people"}>
            <span className={styles.landingCardTitle}>The team</span>
            <span className={styles.landingCardText}>The engineers and designers who do the work.</span>
            <Count n={peopleCount} singular={"person"} plural={"people"}/>
            <span className={styles.landingCardMore}>Meet the people <Arrow/></span>
          </Link>
        </div>
      </section>

      {services.length > 0 ? (
        <section className={styles.services} aria-labelledby={"services-title"}>
          <h2 id={"services-title"} className={styles.sectionHeading}>What we do</h2>
          <ul className={styles.serviceList}>
            {services.map((s) => (
              <li key={s.name} className={styles.serviceItem}>
                <span className={styles.serviceName}>{s.name.replace("agent-ready", "agent\u2011ready")}</span>
                <span className={styles.serviceDetail}>{s.detail}</span>
                {s.proof.external
                  ? <a className={styles.serviceProof} href={s.proof.href} aria-label={s.proof.ariaLabel} target="_blank" rel="noreferrer noopener">{s.proof.label} ↗</a>
                  : <Link className={styles.serviceProof} href={s.proof.href} aria-label={s.proof.ariaLabel}>{s.proof.label} →</Link>}
              </li>
            ))}
          </ul>
          <p className={styles.serviceNote}>{howWeWork}</p>
        </section>
      ) : null}

      <WorkWithUs text={org.contactBrief}/>
    </div>
  )
}
