import Link from 'next/link';
import Image from 'next/image';
import T from '@/components/T';
import { projects } from '@/lib/projects-data';

export default function ScrollShowcase() {
  return <section aria-labelledby="selected-work" className="mx-auto max-w-6xl px-5 py-16 text-center">
    <Link href="/projects#project-tour" className="work-entry group">
      <Image src={projects[0].image} alt="" fill sizes="(min-width: 1100px) 1100px, 95vw" className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"/>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"/>
      <div className="relative z-10 m-auto px-6">
        <h2 id="selected-work" className="font-display text-4xl md:text-6xl"><T k="v3.work.title"/></h2>
        <span className="cinematic-btn-glass mt-5"><T k="hero.viewProjects"/> ↗</span>
      </div>
    </Link>
  </section>;
}
