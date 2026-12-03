import {ProLayout} from "@/components/standalonePages/portfolioPro/layout";
import {ItemList} from "@/components/standalonePages/portfolioPro/itemList";
import {ItemDict} from "@/components/standalonePages/portfolio/types";
import {GetStaticProps} from "next";
import {loadPortfolio} from "@/util/portfolio";
import {listGraph} from "@/util/structuredData";


const title = "Case studies: DeFi, SaaS, cloud and QA · az.sh, Oulu and Helsinki"
const description = "Case studies by az.sh, a software consultancy in Finland: a DeFi protocol takeover, "
  + "a real-time auction SaaS, brand design and QA."
const lede = "Selected engagements, written up in enough detail to judge the engineering behind them."

const ProProjects = ({projects}: {projects: ItemDict}) => (
  <ProLayout
    active={'projects'}
    title={title}
    description={description}
    jsonLd={listGraph('projects', projects, title, description)}
    markdownPath={"/portfolio/projects.md"}
  >
    <ItemList items={projects} target={'projects'} title={"Projects"} lede={lede}/>
  </ProLayout>
)

export const getStaticProps: GetStaticProps = async () => ({
  props: {projects: (await loadPortfolio()).projects},
  revalidate: 300,
})

export default ProProjects
