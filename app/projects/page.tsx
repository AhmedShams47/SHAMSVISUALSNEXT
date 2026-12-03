import ProjectHero from '@/components/projects/ProjectHero';
import ProjectStage from '@/components/projects/ProjectStage';
import ProjectsGrid from '@/components/projects/ProjectsGrid';
import HowIBuild from '@/components/projects/HowIBuild';
import ProjectsCTA from '@/components/projects/ProjectsCTA';
import { projects } from '@/lib/projects-data';

export const metadata = {
  title: 'Projects',
  description: 'Thirteen self-directed web design and development builds across nine industries — real estate, beauty, luxury, fashion, healthcare, fitness, technology, automotive and creative — each with a live demo and case study.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectHero />
      <ProjectStage />
      <ProjectsGrid projects={projects} />
      <HowIBuild />
      <ProjectsCTA />
    </>
  );
}
