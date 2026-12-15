import styles from "@/components/standalonePages/portfolioPro/pro.module.css";
import Link from "next/link";
import {useEffect, useState} from "react";
import {useLang} from "@/util/lang";
import {chooseConsent, Consent, hasAdTags, hasAnalyticsTags, hasTags, readConsent, startTracking, trackEmailClick} from "@/util/tracking";


const OPEN_EVENT = "azsh:cookie-settings"

// The two languages must ask for the same thing: change them together.
const text = {
  en: {
    settings: "Cookie settings", title: "Cookies", purposes: "Cookie purposes", what: "What we use",
    askAds: "az.sh Oy asks to use cookies from Google (Analytics, Ads) and LinkedIn to measure visits, see which ads lead to an enquiry, and show our ads to past visitors. Data may go to the USA. Nothing loads until you choose.",
    askAnalytics: "az.sh Oy asks to use Google Analytics cookies to see which pages are read and how people arrive. Data may go to the USA. Nothing loads until you choose.",
    measurement: "Measurement", measurementDetail: "Google Analytics: which pages are read and how people arrive.",
    ads: "Advertising", adsDetail: "Google Ads and LinkedIn: which ads lead to an enquiry, and remarketing: showing our ads to past visitors.",
    reject: "Reject all", accept: "Accept all", save: "Save my choice", choose: "Choose",
  },
  fi: {
    settings: "Evästeasetukset", title: "Evästeet", purposes: "Evästeiden käyttötarkoitukset", what: "Mitä käytämme (englanniksi)",
    askAds: "az.sh Oy pyytää lupaa käyttää Googlen (Analytics, Ads) ja LinkedInin evästeitä. Niillä mitataan käyntejä, nähdään, mitkä mainokset johtavat yhteydenottoon, ja näytetään mainoksiamme sivuilla käyneille. Tietoja voi siirtyä Yhdysvaltoihin. Mitään ei ladata ennen kuin valitset.",
    askAnalytics: "az.sh Oy pyytää lupaa käyttää Google Analyticsin evästeitä. Niillä nähdään, mitä sivuja luetaan ja mistä sivuille tullaan. Tietoja voi siirtyä Yhdysvaltoihin. Mitään ei ladata ennen kuin valitset.",
    measurement: "Mittaus", measurementDetail: "Google Analytics: mitä sivuja luetaan ja mistä sivuille tullaan.",
    ads: "Mainonta", adsDetail: "Google Ads ja LinkedIn: mitkä mainokset johtavat yhteydenottoon, sekä uudelleenmarkkinointi eli mainostemme näyttäminen sivuilla käyneille.",
    reject: "Hylkää kaikki", accept: "Hyväksy kaikki", save: "Tallenna valinta", choose: "Valitse",
  },
}

// The footer link that brings the banner back. Renders nothing when no tag is configured.
export const CookieSettingsLink = () => {
  const t = text[useLang()]
  return hasTags ? (
    <button type={"button"} className={styles.footerLink} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      {t.settings}
    </button>
  ) : null
}

// Asks once, before any tag loads. Accept and Reject are the same size and
// weight; "Choose" opens one switch per purpose.
export const ConsentBanner = () => {
  const t = text[useLang()]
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
      <h2 id={"consent-title"} className={styles.consentTitle}>{t.title}</h2>
      <p className={styles.consentText}>
        {hasAdTags ? t.askAds : t.askAnalytics}
        {" "}<Link href={"/portfolio/privacy#cookies"}>{t.what}</Link>
      </p>
      {details && (
        <fieldset className={styles.consentChoices}>
          <legend className={styles.visuallyHidden}>{t.purposes}</legend>
          {hasAnalyticsTags && (
            <label className={styles.consentChoice}>
              <input type={"checkbox"} checked={choice.analytics} onChange={(e) => setChoice({...choice, analytics: e.target.checked})}/>
              <span><b>{t.measurement}</b> · {t.measurementDetail}</span>
            </label>
          )}
          {hasAdTags && (
            <label className={styles.consentChoice}>
              <input type={"checkbox"} checked={choice.ads} onChange={(e) => setChoice({...choice, ads: e.target.checked})}/>
              <span><b>{t.ads}</b> · {t.adsDetail}</span>
            </label>
          )}
        </fieldset>
      )}
      <div className={styles.consentActions}>
        <button type={"button"} className={styles.consentButton} onClick={() => save({analytics: false, ads: false})}>{t.reject}</button>
        <button type={"button"} className={styles.consentButton} onClick={() => save({analytics: true, ads: true})}>{t.accept}</button>
        {details
          ? <button type={"button"} className={styles.consentLink} onClick={() => save(choice)}>{t.save}</button>
          : <button type={"button"} className={styles.consentLink} onClick={() => setDetails(true)}>{t.choose}</button>}
      </div>
    </section>
  )
}
