import styles from "@/components/standalonePages/portfolioPro/pro.module.css";
import Link from "next/link";
import {CopyValue} from "@/components/standalonePages/portfolioPro/copyValue";
import {org} from "@/util/site";
import {MailIcon} from "@/components/standalonePages/portfolioPro/layout";
import {Avatar} from "@/components/standalonePages/portfolioPro/avatar";
import {MetaText} from "@/components/standalonePages/portfolioPro/itemDetail";
import {WorkWithUs} from "@/components/standalonePages/portfolioPro/workWithUs";
import {RelatedItem} from "@/util/portfolio";
import {Fragment} from "react";



// A service and the page that proves it, resolved by the page from util/site.ts.
export type ServiceProof = {name: string, detail: string, proof: {label: string, ariaLabel: string, href: string, external: boolean}}

type LandingProps = {
  caseStudies: (RelatedItem & {summary?: string | null})[]
  team: RelatedItem[]
  services: ServiceProof[]
  // The service pages in Finnish.
  finnish: {name: string, href: string}[]
}

export const Landing = ({caseStudies, team, services, finnish}: LandingProps) => {

  return (
    <div className={styles.landing}>
      <p className={styles.eyebrow}>{org.legalName} · software engineering and design · {org.locations.join(" and ")}, Finland</p>
      <h1 className={styles.landingLede}>
        We build and run software end to end: architecture, implementation, infrastructure and design.
      </h1>

      <div className={styles.landingActions}>
        <Link className={styles.primaryButton} href={"/portfolio/contact"}><MailIcon/>Tell us about your project</Link>
        <a className={styles.textLink} href={`mailto:${org.email}`}>{org.email}</a>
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
              {c.subtitle ? <span className={styles.landingCardText}><MetaText text={c.subtitle}/></span> : null}
              {c.summary ? <span className={styles.landingCardSummary}>{c.summary}</span> : null}
              <span className={styles.landingCardMore}>Read case study →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Who does the work, as faces: one click to the team, two to a person. */}
      {team.length > 0 ? (
        <Link className={styles.teamBand} href={"/portfolio/people"}>
          <span className={styles.avatarStack} aria-hidden={true}>
            {team.slice(0, 9).map((m) => <Avatar key={m.id} src={m.icon} name={m.title} size={'sm'} kind={'person'}/>)}
          </span>
          <span className={styles.teamBandText}>
            <span className={styles.landingCardTitle}>The team</span>
            <span className={styles.landingCardText}>{team.length} engineers and designers who do the work, plus specialists from our network</span>
          </span>
          <span className={styles.landingCardMore}>Meet the people →</span>
        </Link>
      ) : null}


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
          <p className={styles.serviceNote} lang={"fi"}>
            Suomeksi: {finnish.map((f, i) => (
              <Fragment key={f.href}>{i > 0 ? " · " : ""}<Link className={styles.textLink} href={f.href}>{f.name}</Link></Fragment>
            ))}
          </p>
        </section>
      ) : null}

      <WorkWithUs text={org.contactBrief}/>
    </div>
  )
}
