import styles from "@/components/standalonePages/portfolioPro/pro.module.css";
import {FormEvent, useEffect, useRef, useState} from "react";
import {checkEnquiry, FieldErrors, minFillMs, topics} from "@/util/contact";
import {trackLead, visitSource} from "@/util/tracking";
import {org} from "@/util/site";
import {useLang} from "@/util/lang";


type State = {kind: "idle"} | {kind: "sending"} | {kind: "sent", name: string} | {kind: "failed"}

// `errors` and `topics`: the Finnish wording of what util/contact.ts returns. The
// values sent stay in English, so the enquiry email reads the same either way.
const text = {
  en: {
    name: "Name", email: "Work email", company: "Company", area: "Area", optional: "(optional)", chooseOne: "Choose one",
    message: "What do you need?", brief: org.contactBrief, send: "Send message", sending: "Sending…",
    privacy: "We use your details to reply, and the page and campaign that brought you here to see what works.", privacyLink: "Privacy notice",
    thanks: (name: string) => `Thanks${name ? `, ${name}` : ""}. Your message is with us.`,
    next: `We reply from ${org.email}. If it is urgent, call ${org.telephone}.`,
    failed: "The message did not go through. Please email it to ", failedCall: ` instead, or call ${org.telephone}.`,
    errors: {} as FieldErrors, topics: {} as Record<string, string>,
  },
  fi: {
    name: "Nimi", email: "Työsähköposti", company: "Yritys", area: "Aihe", optional: "(vapaaehtoinen)", chooseOne: "Valitse",
    message: "Mitä tarvitsette?", brief: "Kerro, mitä olette rakentamassa, missä vaiheessa se on (idea, kehityksessä vai tuotannossa) ja milloin tarvitsette apua.", send: "Lähetä viesti", sending: "Lähetetään…",
    privacy: "Käytämme tietojasi vastaamiseen. Lisäksi katsomme, miltä sivulta ja mistä kampanjasta tulit, jotta tiedämme, mikä toimii.", privacyLink: "Tietosuojaseloste (englanniksi)",
    thanks: (name: string) => `Kiitos${name ? `, ${name}` : ""}. Viestisi on perillä.`,
    next: `Vastaamme osoitteesta ${org.email}. Jos asia on kiireellinen, soita ${org.telephone}.`,
    failed: "Viestin lähetys ei onnistunut. Lähetä se sähköpostilla osoitteeseen ", failedCall: ` tai soita ${org.telephone}.`,
    errors: {
      name: "Kirjoita nimesi.", email: "Anna sähköpostiosoite, johon voimme vastata.", message: "Kerro työstä lyhyesti, yksi lause riittää.",
    } as FieldErrors,
    topics: {
      "Web3 and DeFi protocol engineering": "Web3 ja DeFi", "Fullstack product development": "Ohjelmistokehitys",
      "Cloud platforms and DevOps": "Pilvi ja DevOps", "Test automation and quality assurance": "Testiautomaatio ja laadunvarmistus",
      "Brand, UI and UX design": "Brändi ja käyttöliittymäsuunnittelu",
      "AI-assisted delivery and agent-ready software": "Tekoälyavusteinen ohjelmistokehitys",
      "Embedded systems": "Sulautetut järjestelmät", "Something else": "Jokin muu",
    } as Record<string, string>,
  },
}

// Posts to /api/contact, which emails the enquiry to org.email. On any
// failure it says so and gives the email address, so no enquiry is lost silently.
export const ContactForm = ({defaultTopic = ""}: {defaultTopic?: string}) => {
  const t = text[useLang()]
  const [state, setState] = useState<State>({kind: "idle"})
  const [errors, setErrors] = useState<FieldErrors>({})
  const openedAt = useRef(0)
  const status = useRef<HTMLDivElement>(null)

  useEffect(() => { openedAt.current = Date.now() }, [])
  useEffect(() => { if (state.kind === "sent" || state.kind === "failed") status.current?.focus() }, [state.kind])

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    // Never block a quick human on the timing check: wait out the remainder instead.
    const elapsed = Date.now() - openedAt.current
    const body = {...data, source: visitSource(), elapsedMs: Math.max(elapsed, minFillMs)}
    if (elapsed < minFillMs) await new Promise((r) => setTimeout(r, minFillMs - elapsed))
    const checked = checkEnquiry({...body, website: data.website ?? ""})
    if (!checked.ok && !checked.spam) {
      setErrors(checked.errors)
      const first = Object.keys(checked.errors)[0]
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setErrors({})
    setState({kind: "sending"})
    try {
      const res = await fetch("/api/contact", {method: "POST", headers: {"content-type": "application/json"}, body: JSON.stringify(body)})
      const json = await res.json().catch(() => ({})) as {errors?: FieldErrors}
      if (res.ok) {
        trackLead(data.topic ?? "")
        setState({kind: "sent", name: data.name?.trim().split(/\s+/)[0] ?? ""})
        return
      }
      if (res.status === 400 && json.errors && !json.errors.form) {
        setErrors(json.errors)
        setState({kind: "idle"})
        return
      }
      setState({kind: "failed"})
    } catch {
      setState({kind: "failed"})
    }
  }

  if (state.kind === "sent") {
    return (
      <div className={styles.formDone} ref={status} tabIndex={-1} role={"status"}>
        <h2 className={styles.workWithUsTitle}>{t.thanks(state.name)}</h2>
        <p className={styles.workWithUsText}>{t.next}</p>
      </div>
    )
  }

  const err = (k: keyof FieldErrors) => errors[k]
    ? <span id={`${k}-error`} className={styles.fieldError}>{t.errors[k] ?? errors[k]}</span>
    : null

  return (
    <form className={styles.contactForm} onSubmit={submit} noValidate={true} aria-describedby={"form-privacy"}>
      <div className={styles.fieldRow}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t.name}</span>
          <input className={styles.input} name={"name"} autoComplete={"name"} required={true} maxLength={100}
                 aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined}/>
          {err("name")}
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t.email}</span>
          <input className={styles.input} name={"email"} type={"email"} autoComplete={"email"} required={true} maxLength={200}
                 aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}/>
          {err("email")}
        </label>
      </div>
      <div className={styles.fieldRow}>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t.company} <span className={styles.fieldOptional}>{t.optional}</span></span>
          <input className={styles.input} name={"company"} autoComplete={"organization"} maxLength={150}/>
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>{t.area} <span className={styles.fieldOptional}>{t.optional}</span></span>
          <select className={styles.input} name={"topic"} defaultValue={topics.includes(defaultTopic) ? defaultTopic : ""}>
            <option value={""}>{t.chooseOne}</option>
            {topics.map((name) => <option key={name} value={name}>{t.topics[name] ?? name}</option>)}
          </select>
        </label>
      </div>
      <label className={styles.field}>
        <span className={styles.fieldLabel}>{t.message}</span>
        <span className={styles.fieldHint} id={"message-hint"}>{t.brief}</span>
        <textarea className={styles.input} name={"message"} rows={6} required={true} maxLength={5000}
                  aria-invalid={!!errors.message} aria-describedby={`message-hint${errors.message ? " message-error" : ""}`}/>
        {err("message")}
      </label>
      {/* Honeypot: hidden from people and screen readers, filled in by bots. */}
      <label className={styles.honeypot} aria-hidden={true}>
        Website <input name={"website"} tabIndex={-1} autoComplete={"off"}/>
      </label>
      <div className={styles.formActions}>
        <button className={styles.submitButton} type={"submit"} disabled={state.kind === "sending"}>
          {state.kind === "sending" ? t.sending : t.send}
        </button>
        <p id={"form-privacy"} className={styles.fieldHint}>
          {t.privacy} <a href={"/portfolio/privacy"}>{t.privacyLink}</a>
        </p>
      </div>
      {state.kind === "failed" && (
        <div className={styles.formFailed} ref={status} tabIndex={-1} role={"alert"}>
          {t.failed}<a href={`mailto:${org.email}`}>{org.email}</a>{t.failedCall}
        </div>
      )}
    </form>
  )
}
