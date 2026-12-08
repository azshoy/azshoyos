import styles from "@/components/standalonePages/portfolioPro/pro.module.css";
import {CopyValue} from "@/components/standalonePages/portfolioPro/copyValue";
import {MailIcon} from "@/components/standalonePages/portfolioPro/layout";
import {org} from "@/util/site";
import Link from "next/link";


// The next step after reading the proof: the same contact pair everywhere.
export const WorkWithUs = ({title = "Work with us", text}: {title?: string, text: string}) => (
  <section className={styles.workWithUs} aria-label={title}>
    <h2 className={styles.workWithUsTitle}>{title}</h2>
    <p className={styles.workWithUsText}>{text}</p>
    <div className={styles.workWithUsActions}>
      <Link className={styles.primaryButton} href={"/portfolio/contact"}><MailIcon/>Tell us about your project</Link>
      <a className={styles.textLink} href={`mailto:${org.email}`}>{org.email}</a>
      <CopyValue value={org.telephone} label={"phone number"}/>
    </div>
  </section>
)
