import CinematicScrollSection from '@/components/CinematicScrollSection';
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
      <CinematicScrollSection />
      <figure className="mx-auto max-w-5xl px-5 py-12">
        <video className="glass-card aspect-video w-full rounded-3xl bg-black" controls
          playsInline preload="none" poster="/images/poster-cyberpunk.jpg"
          src="/videos/cyberpunk.mp4" aria-label="Cyberpunk motion study" />
      </figure>
      <ProjectsGrid projects={projects} />
      <HowIBuild />
      <ProjectsCTA />
    </>
  );
}
