import styles from "@/components/standalonePages/portfolioPro/pro.module.css";
import {Avatar} from "@/components/standalonePages/portfolioPro/avatar";
import {MainText, sectionsOf} from "@/components/standalonePages/portfolioPro/mainText";
import {ItemDict} from "@/components/standalonePages/portfolio/types";
import Link from "next/link";
import {asPerson, PersonEducation, PersonFacts} from "@/components/standalonePages/portfolioPro/personSections";
import {orderedGroups, tagGroupClass} from "@/components/standalonePages/portfolioPro/tags";
import {cls} from "@/util/misc";
import {itemPath, RelatedItem} from "@/util/portfolio";
import {isPlayfulRole, org} from "@/util/site";
import {MailIcon} from "@/components/standalonePages/portfolioPro/layout";
import {WorkWithUs} from "@/components/standalonePages/portfolioPro/workWithUs";


// The link between people and projects lives on the person entry. Both sides are
// resolved at build time (util/portfolio.ts) so neither page has to fetch the other list.
export type {RelatedItem} from "@/util/portfolio";

type ItemDetailProps = {
  items: ItemDict
  id: string
  target: 'projects' | 'people'
  // Projects this person worked on.
  related?: RelatedItem[]
  // People who worked on this project.
  team?: RelatedItem[]
}

// "2024 → present" should never break with the arrow orphaned at a line end.
export const keepArrows = (text: string) => text.replace(/ → /g, "\u00a0→\u00a0")

// "Case study · anonymised client · 2024 → present": each "·" sticks to the
// word before it, so no line starts on a stray separator, and the last segment
// (usually the dates) wraps as one unit.
export const MetaText = ({text}: {text: string}) => {
  const parts = keepArrows(text).split(" · ")
  const last = parts.pop()
  return <>{parts.map((part) => `${part}\u00a0· `).join("")}<span className={styles.metaPart}>{last}</span></>
}

const backLabel = {projects: "Back to projects", people: "Back to people"}

export const ItemDetail = ({items, id, target, related = [], team = []}: ItemDetailProps) => {
  const item = items[id]

  if (!item) {
    return (
      <>
        <Link className={styles.back} href={`/portfolio/${target}`}>← {backLabel[target]}</Link>
        <p className={styles.empty}>{Object.keys(items).length === 0 ? "Loading…" : "Not found."}</p>
      </>
    )
  }

  const tagGroups = orderedGroups(item.tags ?? {}).filter(([, v]) => v && v.length > 0)
  const person = asPerson(item)

  return (
    <div className={styles.enter}>
      <Link className={styles.back} href={`/portfolio/${target}`}>← {backLabel[target]}</Link>

      <div className={styles.detailHead}>
        <Avatar src={item.icon} name={item.title} size={target === 'people' ? 'xl' : 'lg'} kind={target === 'people' ? 'person' : 'project'} lead={true}/>
        <div>
          <h1 className={styles.detailTitle}>{item.title}</h1>
          {item.subtitle ? <p className={styles.detailSubtitle} data-nosnippet={isPlayfulRole(item.subtitle) || undefined}><MetaText text={item.subtitle}/></p> : null}
          {item.alternateTitle ? (
            <p className={styles.handle}>Handle: {item.alternateTitle}</p>
          ) : null}
          {person?.contact?.email ? (
            <a className={cls(styles.primaryButton, styles.headButton)} href={`mailto:${person.contact.email}`}>
              <MailIcon/>Email {person.firstName || item.title.split(" ")[0]}
            </a>
          ) : null}
        </div>
        {person ? <div className={styles.headFacts}><PersonFacts person={person}/></div> : null}
      </div>

      {/* On narrow screens the aside drops below the whole article, so the
          people who did the work are named up front as well. */}
      {team.length > 0 ? (
        <div className={styles.teamStrip}>
          <span className={styles.asideHead}>Team</span>
          <div className={styles.teamStripRow}>
            {team.map((m) => (
              <Link className={styles.teamChip} key={m.id} href={m.href}>
                <Avatar src={m.icon} name={m.title} size={'sm'} kind={'person'}/>
                <span className={styles.relatedRowText}>
                  <span className={styles.relatedRowTitle}>{m.title}</span>
                  {m.subtitle ? <span className={styles.relatedRowSub} data-nosnippet={isPlayfulRole(m.subtitle) || undefined}>{m.subtitle}</span> : null}
                </span>
                <span className={styles.rowArrow} aria-hidden={true}>→</span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      {/* The aside's contents list, for screens where the aside has dropped below the article. */}
      {!person && item.mainText && sectionsOf(item.mainText).length >= 4 ? (
        <details className={styles.mobileContents}>
          <summary>On this page</summary>
          <ul className={styles.contents}>
            {sectionsOf(item.mainText).map((s) => (
              <li key={s.id}><a href={`#${s.id}`}>{s.label}</a></li>
            ))}
          </ul>
        </details>
      ) : null}

      <div className={styles.detailBody}>
        <article className={styles.article}>
          {person ? (
            <>
              {/* The short pitch is the positioning line; the pitch below it is
                  the bio. When there is no short pitch the bio leads instead. */}
              {person.shortPitch ? <p className={styles.lede} data-nosnippet={true}>{person.shortPitch}</p> : null}
              {item.mainText
                ? <MainText text={item.mainText} images={item.mainTextImages} lede={!person.shortPitch}/>
                : (person.shortPitch ? null : <p className={styles.lede}>{item.description}</p>)}
            </>
          ) : (
            <>
              {item.description ? <p className={styles.lede}>{item.description}</p> : null}
              {item.mainText ? <MainText text={item.mainText} images={item.mainTextImages} skipFirstParagraph={true}/> : null}
            </>
          )}
          {person ? <PersonEducation person={person}/> : null}
          {related.length > 0 ? (
            <>
              <h2 className={styles.sectionHeading}>Worked on</h2>
              <div className={styles.relatedRows}>
                {related.map((r) => (
                  <Link className={styles.relatedRow} key={r.id} href={r.href}>
                    <Avatar src={r.icon} name={r.title} size={'sm'} kind={'project'}/>
                    <span className={styles.relatedRowText}>
                      <span className={styles.relatedRowTitle}>{r.title}</span>
                      {r.subtitle ? <span className={styles.relatedRowSub}><MetaText text={r.subtitle}/></span> : null}
                    </span>
                    <span className={styles.rowArrow} aria-hidden={true}>→</span>
                  </Link>
                ))}
              </div>
            </>
          ) : null}
          {item.links && item.links.length > 0 ? (
            <>
              <h2 className={styles.sectionHeading}>Links</h2>
              <div className={styles.mainLinks}>
                {item.links.map((l) => (
                  <a className={styles.asideLink} key={l.url} href={l.url} target="_blank" rel="noreferrer noopener">
                    {l.text || l.url} ↗
                  </a>
                ))}
              </div>
            </>
          ) : null}
        </article>

        <aside className={styles.aside}>
          {team.length > 0 ? (
            <div className={cls(styles.asideBlock, styles.asideTeam)}>
              <h2 className={styles.asideHead}>Team</h2>
              <div className={styles.relatedRows}>
                {team.map((m) => (
                  <Link className={styles.teamRow} key={m.id} href={m.href}>
                    <Avatar src={m.icon} name={m.title} size={'sm'} kind={'person'}/>
                    <span className={styles.relatedRowText}>
                      <span className={styles.relatedRowTitle}>{m.title}</span>
                      {m.subtitle ? <span className={styles.relatedRowSub} data-nosnippet={isPlayfulRole(m.subtitle) || undefined}>{m.subtitle}</span> : null}
                    </span>
                    <span className={styles.rowArrow} aria-hidden={true}>→</span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
          {tagGroups.map(([group, values]) => (
            <div className={styles.asideBlock} key={group}>
              <h2 className={styles.asideHead}>{group}</h2>
              <div className={styles.tags}>
                {values.map((v) => (
                  <Link
                    className={cls(styles.tag, styles.tagButton, tagGroupClass(group))}
                    key={v}
                    href={`/portfolio/${target}?tag=${encodeURIComponent(v)}`}
                  >{v}</Link>
                ))}
              </div>
            </div>
          ))}
          {/* A long write-up gets a contents list; it comes last in the aside and sticks, so it stays in reach. */}
          {!person && item.mainText && sectionsOf(item.mainText).length >= 4 ? (
            <nav className={cls(styles.asideBlock, styles.asideContents, styles.asideSticky)} aria-label={"On this page"}>
              <h2 className={styles.asideHead}>On this page</h2>
              <ul className={styles.contents}>
                {sectionsOf(item.mainText).map((s) => (
                  <li key={s.id}><a href={`#${s.id}`}>{s.label}</a></li>
                ))}
              </ul>
            </nav>
          ) : null}
        </aside>
      </div>

      {/* After the tags on narrow screens too, so the page ends on the next step:
          more proof, then a conversation. */}
      {target === 'people' ? (
        <div className={styles.detailClose}>
          <WorkWithUs title={"Work with us"} text={org.contactBrief}/>
        </div>
      ) : null}
      {target === 'projects' ? (
        <div className={styles.detailClose}>
          {Object.keys(items).length > 1 ? (
            <section className={styles.moreWork} aria-labelledby={"more-work"}>
              <h2 id={"more-work"} className={styles.sectionHeading}>More case studies</h2>
              <div className={styles.relatedRows}>
                {Object.values(items).filter((other) => other.id !== id).map((other) => (
                  <Link className={styles.relatedRow} key={other.id} href={itemPath('projects', other)}>
                    <Avatar src={other.icon} name={other.title} size={'sm'} kind={'project'}/>
                    <span className={styles.relatedRowText}>
                      <span className={styles.relatedRowTitle}>{other.title}</span>
                      {other.subtitle ? <span className={styles.relatedRowSub}><MetaText text={other.subtitle}/></span> : null}
                    </span>
                    <span className={styles.rowArrow} aria-hidden={true}>→</span>
                  </Link>
                ))}
              </div>
              <Link className={styles.allLink} href={"/portfolio/projects"}>All projects →</Link>
            </section>
          ) : null}
          <WorkWithUs title={"Need something like this?"} text={org.contactBrief}/>
        </div>
      ) : null}
    </div>
  )
}
