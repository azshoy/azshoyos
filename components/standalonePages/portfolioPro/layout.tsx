import styles from "@/components/standalonePages/portfolioPro/pro.module.css";
import {cls} from "@/util/misc";
import Head from "next/head";
import Link from "next/link";
import {ThemeToggle, themeBootScript} from "@/components/standalonePages/portfolioPro/themeToggle";
import {ReactNode, useEffect} from "react";
import {CopyValue} from "@/components/standalonePages/portfolioPro/copyValue";
import {SeoHead} from "@/components/seo/SeoHead";
import {absoluteUrl, org} from "@/util/site";
import {Lang, LangContext} from "@/util/lang";
import {ConsentBanner, CookieSettingsLink} from "@/components/standalonePages/portfolioPro/consent";


type ProLayoutProps = {
  active?: 'projects' | 'people'
  // Language of the page and of the header, footer, form and cookie banner around it.
  lang?: Lang
  title: string
  // Shown in search results and in link previews on Slack, LinkedIn etc.
  description?: string
  // Structured data for this page, from util/structuredData.
  jsonLd?: object
  // This page's Markdown twin (see pages/md), for agents.
  markdownPath?: string
  // The same page in other languages (hreflang), itself included.
  alternates?: {hrefLang: string, path: string}[]
  image?: string
  noindex?: boolean
  ogType?: 'website' | 'article' | 'profile'
  children: ReactNode
}

export const MailIcon = () => (
  <svg className={styles.contactIcon} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden={true}>
    <rect x="1.75" y="3.25" width="12.5" height="9.5" rx="1.5"/>
    <path d="M2.5 4.25 8 8.5l5.5-4.25"/>
  </svg>
)

const defaultDescription = "Software engineering and design: selected work and the people behind it."

const nav = [
  {href: "/portfolio/projects", label: {en: "Projects", fi: "Projektit"}, key: "projects"},
  {href: "/portfolio/people", label: {en: "People", fi: "Tiimi"}, key: "people"},
  {href: "/", label: {en: "Desktop", fi: "Työpöytä"}, key: "desktop"},
]

// The Finnish pages carry their own contact form, so Contact stays on the page.
const chrome = {
  en: {home: "az.sh, home", contact: "Contact", contactLabel: "Contact az.sh", contactHref: "/portfolio/contact",
    businessId: "Business ID", places: `${org.locations.join(" and ")}, Finland`, email: "email address", privacy: "Privacy"},
  fi: {home: "az.sh, etusivu", contact: "Ota yhteyttä", contactLabel: "Ota yhteyttä az.sh:hon", contactHref: "#yhteys",
    businessId: "Y-tunnus", places: "Oulu ja Helsinki", email: "sähköpostiosoite", privacy: "Tietosuoja (englanniksi)"},
}

export const ProLayout = ({active, lang = "en", title, description, jsonLd, markdownPath, alternates, image, noindex, ogType, children}: ProLayoutProps) => {
  const t = chrome[lang]
  // pages/_document.tsx sets <html lang> on a full load; this keeps it right
  // when people move between the languages without one.
  useEffect(() => {
    document.documentElement.lang = lang
    return () => { document.documentElement.lang = "en" }
  }, [lang])
  return (
    <LangContext.Provider value={lang}>
    <div className={styles.page}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        {alternates?.map((a) => <link key={a.hrefLang} rel="alternate" hrefLang={a.hrefLang} href={absoluteUrl(a.path)}/>)}
      </Head>
      <SeoHead
        title={title}
        description={description ?? defaultDescription}
        jsonLd={jsonLd}
        markdownPath={markdownPath}
        image={image}
        noindex={noindex}
        ogType={ogType}
      />
      {/* Inline, not in <Head>: next/head rejects script tags, and this must run
          during parse, before the header paints, to avoid a theme flash. */}
      <script dangerouslySetInnerHTML={{__html: themeBootScript}}/>
      {/* Photos fade in once decoded, which needs the load handler. Without JS
          there is nothing to flip them back on, so show them outright. */}
      <noscript><style dangerouslySetInnerHTML={{__html: "img[data-fade]{opacity:1!important}[data-slot]{animation:none!important}"}}/></noscript>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} href={"/portfolio"} aria-label={t.home}>
            <img className={styles.brandLogo} src={"/icons/start.svg"} alt={"az.sh"}/>
          </Link>
          <div className={styles.headerRight}>
            <nav className={styles.nav}>
              {nav.map((n) => (
                <Link
                  key={n.key}
                  href={n.href}
                  className={cls(styles.navLink, active === n.key ? styles.navLinkActive : '')}
                >
                  {n.label[lang]}
                </Link>
              ))}
            </nav>
            <Link className={styles.contactButton} href={t.contactHref} aria-label={t.contactLabel}>
              <MailIcon/>
              <span className={styles.contactButtonText}>{t.contact}</span>
            </Link>
            <ThemeToggle/>
          </div>
        </div>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>
            {org.legalName} · {t.businessId} {org.businessId} · {t.places}
          </span>
          <span className={styles.footerLinks}>
            <CopyValue value={org.email} label={t.email}/>
            <Link className={styles.footerLink} href={"/portfolio/privacy"}>{t.privacy}</Link>
            <CookieSettingsLink/>
          </span>
        </div>
      </footer>
      <ConsentBanner/>
    </div>
    </LangContext.Provider>
  )
}
