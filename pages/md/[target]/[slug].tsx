import {textRoute, NoPage} from "@/util/textRoute";
import {fiMarkdown, personMarkdown, projectMarkdown} from "@/util/markdown";
import {itemPath, projectsOf, resolveItem, teamOf} from "@/util/portfolio";
import {absoluteUrl} from "@/util/site";
import {fiPageOf, fiPath} from "@/util/fi";


// The Markdown twin of a portfolio page. Reached through middleware.ts:
// /portfolio/projects/<slug>.md, or the HTML URL requested with
// "Accept: text/markdown". The Finnish service pages (/fi/<slug>.md) come here too.
export const getServerSideProps = textRoute("text/markdown; charset=utf-8", ({projects, people}, {target, slug}) => {
  if (target === 'projects') {
    const {item} = resolveItem(projects, slug)
    return item ? {body: projectMarkdown(item, teamOf(item.id, people)), canonical: absoluteUrl(itemPath('projects', item))} : null
  }
  if (target === 'people') {
    const {item} = resolveItem(people, slug)
    return item ? {body: personMarkdown(item, projectsOf(item, projects)), canonical: absoluteUrl(itemPath('people', item))} : null
  }
  if (target === 'fi') {
    const page = fiPageOf(slug)
    return page ? {body: fiMarkdown(page, projects), canonical: absoluteUrl(fiPath(page))} : null
  }
  return null
})

export default NoPage
