import {ServiceLanding} from "@/components/standalonePages/portfolioPro/serviceLanding";
import {servicePaths, serviceProps} from "@/util/serviceProps";


export const getStaticPaths = servicePaths("fi")
export const getStaticProps = serviceProps("fi")

export default ServiceLanding
