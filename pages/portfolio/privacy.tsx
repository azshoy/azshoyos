import styles from "@/components/standalonePages/portfolioPro/pro.module.css";
import {ProLayout} from "@/components/standalonePages/portfolioPro/layout";
import {CookieSettingsLink} from "@/components/standalonePages/portfolioPro/consent";
import {companyPageGraph} from "@/util/structuredData";
import {org} from "@/util/site";
import {hasAdTags, hasAnalyticsTags} from "@/util/tracking";


const title = "Privacy notice · az.sh"
const description = `How ${org.legalName} handles the personal data in enquiries and the cookies on azsh.fi.`
// Owner-reviewed text. Change it here when a processor, a tag or the retention period changes.
const updated = "2026-12-15"

const Privacy = () => (
  <ProLayout title={title} description={description} jsonLd={companyPageGraph("WebPage", "/portfolio/privacy", "Privacy", title, description)}>
    <article className={styles.prose}>
      <h1 className={styles.pageTitle}>Privacy notice</h1>
      <p className={styles.pageLede}>Last updated {updated}. When we change this notice, we change the date.</p>

      <h2>In short</h2>
      <ul>
        <li>When you contact us, we use what you send to reply and to discuss work with you.</li>
        <li>Analytics and advertising cookies run only if you accept them, and you can change that at any time.</li>
        <li>We do not sell your data, and we make no automated decisions about you.</li>
      </ul>

      <h2>Who we are</h2>
      <p>
        {org.legalName} (business ID {org.businessId}), {org.address.streetAddress}, {org.address.postalCode} {org.address.addressLocality}, Finland,
        is the controller of the personal data described here. Questions and requests: <a href={`mailto:${org.email}`}>{org.email}</a>.
      </p>

      <h2>When you contact us</h2>
      <p>
        The contact form sends us your name, email address, company, the area you chose and your message. Name, email and message are
        needed so we can reply; the rest is optional. Nothing requires you to contact us. Emails and calls reach us directly, and calls
        leave the number in our phone logs.
      </p>
      <p>
        The form also sends the page you landed on, the site you came from, and any campaign tags or ad click ids in the link you
        followed (<code>utm_*</code>, <code>gclid</code>, <code>li_fat_id</code>). Your browser keeps them in memory only, and sends them
        only with the form, whether or not you accepted cookies. We use them to see which of our marketing leads to enquiries,
        and we do not pass them to the ad platforms.
      </p>
      <p>
        Our legal basis is our legitimate interest in answering business enquiries and learning which marketing works. If you write for
        yourself, it is also the steps you ask for before a contract.
      </p>
      <p>
        Enquiries reach a shared inbox that several people at {org.legalName} read. We keep them while we are in contact with you.
        Once a year we delete enquiries that did not lead to work and are more than 24 months old. If we agree on work,
        we keep the correspondence for as long as the contract and the law require; accounting records, for example, are kept for six years.
        Ask us and we will delete yours sooner.
      </p>

      <h2>Who else handles the data</h2>
      <ul>
        <li><b>Resend</b> delivers the contact form to our inbox. We use its EU (Ireland) region.</li>
        <li><b>Google Workspace</b> hosts our email.</li>
        <li><b>Vercel</b> hosts the site. Like any web server, it logs technical data such as IP addresses for a short time
          (hours to days) to keep the service running and secure. The contact form also holds your IP address in server memory for
          ten minutes to stop spam; it is not saved. Our legal basis for both is our legitimate interest in running and securing the site.</li>
      </ul>
      <p>
        They process the data for us under data processing agreements. They are US companies, so data may be transferred to the United States
        under the EU–US Data Privacy Framework or the EU standard contractual clauses.
      </p>

      <h2 id={"cookies"}>Cookies and similar storage</h2>
      <p>Without your consent, the portfolio pages (everything under <code>/portfolio</code>, <code>/services</code> and <code>/fi</code>) store only:</p>
      <ul>
        <li><code>pro-theme</code> in your browser&apos;s local storage, if you pick light or dark mode, until you clear your browser data;</li>
        <li><code>azsh-consent</code> in your browser&apos;s local storage: your cookie choice. After 12 months we ask again.</li>
      </ul>
      {(hasAnalyticsTags || hasAdTags) && <>
        <p>Only if you accept:</p>
        <ul>
          {hasAnalyticsTags && <li><b>Measurement:</b> Google Analytics (<code>_ga</code>, <code>_ga_*</code>, 1 year) shows which pages are read and how people arrive. Google Ireland processes this data for us.</li>}
          {hasAdTags && <li><b>Advertising:</b> Google Ads (<code>_gcl_*</code>, 90 days) and the LinkedIn Insight Tag
            (<code>li_*</code>, <code>_li_*</code>, <code>bcookie</code>, <code>lidc</code>, up to 1 year) tell us which ads led to an enquiry,
            and let us show our ads to past visitors (remarketing). Google Ireland measures conversions for us and also uses the data for its
            own advertising as an independent controller. For collecting and sending this data through the Insight Tag, LinkedIn Ireland
            and we are joint controllers: we ask for your consent, and LinkedIn is responsible for what it does with the data afterwards.</li>}
        </ul>
        <p>
          Google Ireland and LinkedIn Ireland may transfer this data to the United States under the EU–US Data Privacy Framework.
          Our legal basis is your consent. You can change or withdraw it at any time: <CookieSettingsLink/>. Withdrawing deletes
          the cookies we can reach. LinkedIn&apos;s own cookies (<code>bcookie</code>, <code>lidc</code>) are on linkedin.com, so you can clear them
          in your browser. Withdrawing does not affect what was done before.
        </p>
      </>}

      <h2>The desktop game</h2>
      <p>
        The console on the desktop at <a href={"/"}>azsh.fi</a> has a puzzle game. When you play it, your browser stores a random player id,
        the name you choose and your progress, and sends the id, the name and your answers to our game server (pesti.azsh.fi) to check them.
        You can delete the progress in your browser with <code>challenge --reset</code>. If you type in your email address to
        subscribe, the console asks before it stores a session id, and we use the address only to email you about the game.
        Our legal basis is providing the game you asked to play and, for the email, your consent. We keep game data and the email address until you unsubscribe or ask us to delete them, and we review the list once a year.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see your data, to correct or delete it, to restrict its use, and to get the data you gave us in a common format.
        You can object at any time to the processing based on our legitimate interest. Where we rely on your consent (cookies, game emails), you can withdraw it at any time; this does not affect what was done before. Email <a href={`mailto:${org.email}`}>{org.email}</a>.
        We reply within one month, and we may ask you to confirm who you are, for example by writing from the address you used.
        You can also complain to the Data Protection Ombudsman (<a href={"https://tietosuoja.fi/en"}>tietosuoja.fi</a>).
      </p>
      <p lang={"fi"}>Tietosuojaseloste suomeksi: kysy osoitteesta {org.email}.</p>
    </article>
  </ProLayout>
)

export default Privacy
