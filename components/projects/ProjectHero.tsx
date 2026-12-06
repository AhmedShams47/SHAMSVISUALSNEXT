import LocalText from '@/components/LocalText';
import LivingScene from '@/components/LivingScene';
import { projects } from '@/lib/projects-data';

/** Stats come straight from the project data, rendered into the server HTML as real numbers. */
const stats = [
  { value: projects.length, label: 'Projects built' },
  { value: new Set(projects.map((p) => p.category)).size, label: 'Industries covered' },
  { value: projects.length, label: 'Case studies' },
];

export default function ProjectHero() {
  return (
    <section className="pt-40 sm:pt-32 pb-14 sm:pb-16 px-4 sm:px-6 relative isolate overflow-hidden min-h-[75svh] flex flex-col justify-center" aria-labelledby="projects-title">
      <LivingScene scene="gallery" image="/images/portrait-projects.webp" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 30%, transparent 20%, hsl(270 12% 4% / 0.78) 75%)' }} />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="hero-fade flex flex-col items-center gap-3 mb-8"><img src="/images/v-logo.webp" alt="" width={72} height={72} className="brand-glass-mark w-14 h-14 md:w-[72px] md:h-[72px] object-contain"/><p className="text-primary text-xs font-display font-bold tracking-[0.24em] uppercase">Shams Visuals <span aria-hidden="true">/</span> <LocalText text={"Portfolio"}/></p></div>
        <h1 id="projects-title" className="hero-rise font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-[0.95] tracking-tight" style={{ animationDelay: '0.08s' }}>
          <LocalText text="Selected works &"/> <span className="prime-text prime-glow"><LocalText text={"case studies"}/></span>
        </h1>
        <p className="hero-rise text-lg sm:text-xl font-medium text-muted-foreground max-w-2xl mx-auto leading-relaxed" style={{ animationDelay: '0.18s' }}>
          <LocalText text={"I design and develop independent digital concepts to explore how different businesses can communicate, present products and turn interest into action. Explore the individual case studies to see the brief, design decisions and features behind each build."}/>
        </p>
        <dl className="hero-rise flex flex-wrap justify-center gap-8 sm:gap-12 md:gap-20 mt-10" style={{ animationDelay: '0.28s' }}>
          {stats.map((s) => (
            <div key={s.label} className="text-center flex flex-col-reverse">
              <dt className="text-xs text-muted-foreground font-display tracking-[0.18em] uppercase mt-1"><LocalText text={s.label}/></dt>
              <dd className="font-display text-4xl md:text-5xl font-bold prime-text">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
