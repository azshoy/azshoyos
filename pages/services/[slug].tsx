import {ServiceLanding} from "@/components/standalonePages/portfolioPro/serviceLanding";
import {servicePaths, serviceProps} from "@/util/serviceProps";


export const getStaticPaths = servicePaths("en")
export const getStaticProps = serviceProps("en")

export default ServiceLanding
