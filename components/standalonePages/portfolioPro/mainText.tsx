import styles from "@/components/standalonePages/portfolioPro/pro.module.css";
import {ZoomImage} from "@/components/standalonePages/portfolioPro/zoomImage";
import {portfolioAPIURL} from "@/components/standalonePages/portfolio/data/dataManager";
import {ReactNode} from "react";
import {slugify} from "@/util/slug";


type MainTextProps = {
  text: string
  images?: {[key: string]: string}
  lede?: boolean
  skipFirstParagraph?: boolean
}

// Exported for util/markdown.ts, which renders the same text format as Markdown.
export const imageToken = /^\{%\s*([^%]+?)\s*%\}$/
export const partHeading = /^PART\s+\d+\s*·/i
// Section headings are written in caps in the project data ("SCOPE", "3 · CORRECTNESS...").
export const isSectionHeading = (line: string) =>
  line.length < 70 && /[A-Z]/.test(line) && line === line.toUpperCase() && !/[.?!]$/.test(line)

// Headings are stored in capitals; the page sets them in sentence case and
// keeps the abbreviations.
const keepUpper = new Set(["UI", "UX", "QA", "API", "APIS", "CI", "CD", "EU", "VAT", "AWS", "KMS", "DAO", "NAV", "RWA", "EVM", "SEO", "MICA", "DEFI", "SAAS"])
const spelled: {[word: string]: string} = {MICA: "MiCA", DEFI: "DeFi", SAAS: "SaaS", APIS: "APIs"}
export const headingCase = (line: string) => {
  const m = line.match(/^(\d+\s*·\s*)?(.*)$/)!
  const words = m[2].toLowerCase().split(/(\s+|[-/,&])/).map((w) => {
    const up = w.toUpperCase()
    return keepUpper.has(up) ? (spelled[up] ?? up) : w
  }).join("")
  return `${m[1] ?? ""}${words.charAt(0).toUpperCase()}${words.slice(1)}`
}

// The section headings of a write-up, for the contents list beside it.
export const sectionsOf = (text: string) => text.split("\n").map((l) => l.trim())
  .filter((l) => l && !imageToken.test(l) && !partHeading.test(l) && isSectionHeading(l))
  .map((l) => ({id: slugify(l), label: headingCase(l)}))

// The API returns image paths relative to its own origin.
const absolute = (src: string) => src.startsWith("http") ? src : `${portfolioAPIURL}${src}`

// A line of "·"-separated figures (the SCALE sections) reads better as a strip
// of numbers than as a sentence. Anything less regular stays a paragraph.
const statParts = (line: string) => {
  const parts = line.replace(/\.$/, "").split("·").map((p) => p.trim()).filter(Boolean)
  if (parts.length < 3) return undefined
  const stats = parts.map((part) => {
    const m = part.match(/^(\S+)\s+(.+)$/)
    return m && /\d/.test(m[1]) ? {value: m[1], label: m[2]} : {value: "", label: part}
  })
  return stats.every((st) => st.value) ? stats : undefined
}

// Lines written as "a · b · c" are lists, not sentences: the stat strip above
// takes the ones that are all figures, these are the prose ones.
export const listParts = (line: string) => {
  const parts = line.replace(/\.$/, "").split("·").map((p) => p.trim()).filter(Boolean)
  return parts.length >= 3 ? parts : undefined
}

const humanize = (key: string) => {
  const words = key.replace(/[_-]+/g, " ").trim()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

export const MainText = ({text, images = {}, lede, skipFirstParagraph = false}: MainTextProps) => {
  const blocks: ReactNode[] = []
  let paragraph = 0
  // Section headings sit under the page's h1, or under a part heading (h2) when
  // the text is split into parts, so the outline never skips a level.
  const SectionHeading = text.split("\n").some((l) => partHeading.test(l.trim())) ? 'h3' : 'h2'

  text.split("\n").forEach((raw, i) => {
    const line = raw.trim()
    if (!line) return

    const img = line.match(imageToken)
    if (img) {
      const key = `{% ${img[1]} %}`
      const src = images[key] ?? images[img[1]]
      if (src) blocks.push(<ZoomImage key={i} src={absolute(src)} alt={humanize(img[1])} caption={humanize(img[1])}/>)
      return
    }

    if (partHeading.test(line)) {
      blocks.push(<h2 className={styles.partHeading} key={i}>{line.replace(partHeading, "").trim()}</h2>)
      return
    }

    if (isSectionHeading(line)) {
      // "1 · Cold-start takeover": the number in the muted colour, so the
      // workstreams read as a sequence apart from the frame sections.
      const heading = headingCase(line)
      const numbered = heading.match(/^(\d+\s*·)\s*(.*)$/)
      blocks.push(<SectionHeading className={styles.articleHeading} id={slugify(line)} key={i}>
        {numbered ? <><span className={styles.headingNumber}>{numbered[1]}</span> {numbered[2]}</> : heading}
      </SectionHeading>)
      return
    }

    const stats = line.includes("·") ? statParts(line) : undefined
    if (stats) {
      blocks.push(
        <div className={styles.statStrip} key={i}>
          {stats.map((st) => (
            <div key={st.label}>
              <span className={styles.statValue}>{st.value}</span>
              <span className={styles.statLabel}>{st.label}</span>
            </div>
          ))}
        </div>
      )
      return
    }

    const items = line.includes("·") ? listParts(line) : undefined
    if (items) {
      blocks.push(
        <ul className={styles.bullets} key={i}>
          {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )
      return
    }

    paragraph += 1
    if (skipFirstParagraph && paragraph === 1) return
    const first = lede && paragraph === 1
    blocks.push(<p className={first ? styles.lede : styles.paragraph} key={i}>{line}</p>)
  })

  return <>{blocks}</>
}
