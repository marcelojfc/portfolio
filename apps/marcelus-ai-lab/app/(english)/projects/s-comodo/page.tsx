import { getShowcaseProject } from '@/data/showcase';
import { ShowcaseDetail } from '@/components/project-showcase';
import { pageMetadata } from '@/data/site-metadata';
const project=getShowcaseProject('s-comodo')!;
export const metadata=pageMetadata('/projects/s-comodo/','en',project.name,project.story.en.summary);
export default function SComodoPage(){return <ShowcaseDetail project={project} locale="en"/>;}
