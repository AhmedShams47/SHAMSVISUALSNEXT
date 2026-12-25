import { pageMeta, Schema, pageGraph } from '@/lib/seo';
import { SITE } from '@/lib/site';
import ProjectHero from '@/components/projects/ProjectHero';
import ProjectStage from '@/components/projects/ProjectStage';
import ProjectsGrid from '@/components/projects/ProjectsGrid';
import HowIBuild from '@/components/projects/HowIBuild';
import ProjectsCTA from '@/components/projects/ProjectsCTA';
import { projects } from '@/lib/projects-data';

export const metadata = pageMeta('/projects',"Web Design Portfolio & 13 Case Studies","Explore 13 independent website concepts by Ahmed Shams, from real estate and retail to automotive services. View live demos and the decisions behind each design.");

export default function ProjectsPage() {
  return (
    <>
      <Schema items={pageGraph('/projects','Web design portfolio','CollectionPage',{mainEntity:{'@type':'ItemList',numberOfItems:projects.length,itemListElement:projects.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.headline,url:SITE.url+'/projects/'+p.id}))}})}/>
      <ProjectHero />
      <ProjectStage />
      <ProjectsGrid projects={projects} />
      <HowIBuild />
      <ProjectsCTA />
    </>
  );
}
