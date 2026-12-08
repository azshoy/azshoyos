import styles from "@/components/standalonePages/portfolioPro/pro.module.css";
import Link from "next/link";
import {useEffect, useState} from "react";
import {chooseConsent, Consent, hasAdTags, hasAnalyticsTags, hasTags, readConsent, startTracking, trackEmailClick} from "@/util/tracking";


const OPEN_EVENT = "azsh:cookie-settings"

// The footer link that brings the banner back. Renders nothing when no tag is configured.
export const CookieSettingsLink = () => hasTags ? (
  <button type={"button"} className={styles.footerLink} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
    Cookie settings
  </button>
) : null

// Asks once, before any tag loads. Accept and Reject are the same size and
// weight; "Choose" opens one switch per purpose.
export const ConsentBanner = () => {
  const [open, setOpen] = useState(false)
  const [details, setDetails] = useState(false)
  const [choice, setChoice] = useState<Consent>({analytics: false, ads: false})

  useEffect(() => {
    const stored = startTracking()
    if (hasTags && !stored) setOpen(true)
    if (stored) setChoice(stored)
    const reopen = () => {
      setChoice(readConsent() ?? {analytics: false, ads: false})
      setDetails(true)
      setOpen(true)
    }
    window.addEventListener(OPEN_EVENT, reopen)
    document.addEventListener("click", trackEmailClick, true)
    return () => {
      window.removeEventListener(OPEN_EVENT, reopen)
      document.removeEventListener("click", trackEmailClick, true)
    }
  }, [])

  if (!open) return null

  const save = (c: Consent) => {
    setOpen(false)
    chooseConsent(c)
  }

  return (
    <section className={styles.consent} role={"dialog"} aria-modal={false} aria-labelledby={"consent-title"}>
      <h2 id={"consent-title"} className={styles.consentTitle}>Cookies</h2>
      <p className={styles.consentText}>
        {hasAdTags
          ? "az.sh Oy asks to use cookies from Google (Analytics, Ads) and LinkedIn to measure visits, see which ads lead to an enquiry, and show our ads to past visitors. Data may go to the USA. Nothing loads until you choose."
          : "az.sh Oy asks to use Google Analytics cookies to see which pages are read and how people arrive. Data may go to the USA. Nothing loads until you choose."}
        {" "}<Link href={"/portfolio/privacy#cookies"}>What we use</Link>
      </p>
      {details && (
        <fieldset className={styles.consentChoices}>
          <legend className={styles.visuallyHidden}>Cookie purposes</legend>
          {hasAnalyticsTags && (
            <label className={styles.consentChoice}>
              <input type={"checkbox"} checked={choice.analytics} onChange={(e) => setChoice({...choice, analytics: e.target.checked})}/>
              <span><b>Measurement</b> · Google Analytics: which pages are read and how people arrive.</span>
            </label>
          )}
          {hasAdTags && (
            <label className={styles.consentChoice}>
              <input type={"checkbox"} checked={choice.ads} onChange={(e) => setChoice({...choice, ads: e.target.checked})}/>
              <span><b>Advertising</b> · Google Ads and LinkedIn: which ads lead to an enquiry, and remarketing: showing our ads to past visitors.</span>
            </label>
          )}
        </fieldset>
      )}
      <div className={styles.consentActions}>
        <button type={"button"} className={styles.consentButton} onClick={() => save({analytics: false, ads: false})}>Reject all</button>
        <button type={"button"} className={styles.consentButton} onClick={() => save({analytics: true, ads: true})}>Accept all</button>
        {details
          ? <button type={"button"} className={styles.consentLink} onClick={() => save(choice)}>Save my choice</button>
          : <button type={"button"} className={styles.consentLink} onClick={() => setDetails(true)}>Choose</button>}
      </div>
    </section>
  )
}
