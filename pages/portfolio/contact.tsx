import styles from "@/components/standalonePages/portfolioPro/pro.module.css";
import {ProLayout} from "@/components/standalonePages/portfolioPro/layout";
import {ContactForm} from "@/components/standalonePages/portfolioPro/contactForm";
import {CopyValue} from "@/components/standalonePages/portfolioPro/copyValue";
import {companyPageGraph} from "@/util/structuredData";
import {org} from "@/util/site";
import {useRouter} from "next/router";


const title = "Contact az.sh: software engineering and design, Oulu and Helsinki"
const description = `Tell us what you are building, in English or Finnish: use the form, email ${org.email} or call ${org.telephone}.`

// The landing page for ads and every "Contact" button. `?topic=<service name>`
// preselects the area, so an ad for one service lands with it chosen.
const ContactPage = () => {
  const {query} = useRouter()
  const topic = typeof query.topic === "string" ? query.topic : ""
  return (
    <ProLayout title={title} description={description} jsonLd={companyPageGraph("ContactPage", "/portfolio/contact", "Contact", title, description)}>
      <div className={styles.contactPage}>
        <div className={styles.contactIntro}>
          <h1 className={styles.pageTitle}>Tell us what you are building</h1>
          <p className={styles.pageLede}>
            We take on whole products and platforms, or the part nobody has time to own. {org.network}
          </p>
        </div>
        <ContactForm key={topic} defaultTopic={topic}/>
        <dl className={styles.contactFacts}>
          <dt>Email</dt>
          <dd><a href={`mailto:${org.email}`}>{org.email}</a></dd>
          <dt>Phone</dt>
          <dd><CopyValue value={org.telephone} label={"phone number"}/></dd>
          <dt>Company</dt>
          <dd>{org.legalName} · Business ID {org.businessId}<br/>{org.address.streetAddress}, {org.address.postalCode} {org.address.addressLocality}</dd>
        </dl>
      </div>
    </ProLayout>
  )
}

export default ContactPage
