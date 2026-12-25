import { pageMeta, Schema, personId, studioId } from '@/lib/seo';
import { services as guides } from '@/lib/services';
import ReplayIntro from '@/components/ReplayIntro';
import CinematicScrollSection from '@/components/CinematicScrollSection';
import Link from 'next/link';
import { ArrowUpRight, Palette, MessagesSquare, PanelsTopLeft, Rocket } from 'lucide-react';
import { Reveal, FadeIn } from '@/components/motion/Reveal';
import T from '@/components/T';
import LivingScene from '@/components/LivingScene';
import ScrollShowcase from '@/components/ScrollShowcase';
import { SITE } from '@/lib/site';

export const metadata = pageMeta('/',"Web Developer & UI/UX Designer in Dhaka","Ahmed Shams builds websites and designs interfaces, brand identities and motion graphics in Dhaka, Bangladesh. Explore his work and website packages from ৳25,000.");

const skills = [
  { icon: MessagesSquare, k: 'skills.plan' },
  { icon: Palette, k: 'skills.design' },
  { icon: PanelsTopLeft, k: 'skills.build' },
  { icon: Rocket, k: 'skills.launch' },
];
const services = ['web', 'ui', 'brand', 'motion', 'social', 'video'];

export default function HomePage() {
  return (
    <>
      <Schema items={[{'@type':'WebPage','@id':SITE.url+'/#page',url:SITE.url+'/',name:SITE.name,isPartOf:{'@id':SITE.url+'/#website'},about:{'@id':studioId},author:{'@id':personId}}]}/>
      <section className="home-intro relative isolate flex flex-col justify-center overflow-hidden" aria-label="Introduction">
        <LivingScene scene="dragon" image="/images/portrait-home.webp" />


        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <Reveal trigger="hero" delay={0.08}>
            <p className="studio-label">Ahmed Shams <span aria-hidden="true">/</span> Dhaka, BD</p>
          </Reveal>

          <Reveal trigger="hero" delay={0.18}>
            <h1 className="font-display text-foreground">
              <T k="hero.title1" />
              <br />
              <em><T k="hero.title2" /></em>
            </h1>
          </Reveal>

          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 md:gap-12">
            <Reveal trigger="hero" delay={0.3} className="flex flex-col gap-6 studio-caption">
              <p className="studio-lead"><T k="hero.desc" /></p>
              <div className="flex flex-wrap gap-3 studio-buttons">
                <Link href="/projects" className="cinematic-btn-primary" data-cursor="hover">
                  <T k="hero.viewProjects" /> <ArrowUpRight className="w-4 h-4 ml-1.5 opacity-80" aria-hidden="true" />
                </Link>
                <Link href="/packages#brief" className="cinematic-btn-glass" data-cursor="hover"><T k="hero.start" /></Link>
                <ReplayIntro />
              </div>
            </Reveal>
          </div>
        </div>

        <FadeIn trigger="hero" delay={0.7} className="hidden lg:flex absolute bottom-3 left-1/2 -translate-x-1/2 flex-col items-center gap-2 opacity-50 pointer-events-none">
          <span className="text-[0.55rem] text-muted-foreground font-display tracking-[0.5em] uppercase"><T k="v3.scroll"/></span>
          <div className="w-px h-10 bg-gradient-to-b from-primary/70 to-transparent" />
        </FadeIn>
      </section>


      <section className="py-24 sm:py-28 px-6" aria-labelledby="disciplines">
        <div className="max-w-5xl mx-auto">
          <Reveal className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-primary text-[0.6rem] font-display tracking-[0.5em] uppercase mb-4"><T k="skills.kicker" /></p>
              <h2 id="disciplines" className="font-display text-3xl md:text-4xl font-bold text-foreground"><T k="skills.title" /></h2>
            </div>
            <p className="max-w-sm text-muted-foreground text-sm leading-relaxed md:text-right"><T k="skills.desc" /></p>
          </Reveal>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-0">
            {skills.map((s, i) => (
              <li key={s.k} className="list-none">
                <Reveal delay={i * 0.08} className="glass-card h-full p-6 group">
                  <div className="mb-4 inline-flex p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary"><s.icon className="w-5 h-5" aria-hidden="true" /></div>
                  <h3 className="font-display text-lg font-semibold uppercase text-foreground mb-2 group-hover:text-primary transition-colors duration-300"><T k={s.k} /></h3>
                  <p className="text-sm text-muted-foreground leading-relaxed"><T k={`${s.k}.note`} /></p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CinematicScrollSection><div aria-hidden="true" className="film-edge"/></CinematicScrollSection>
      <ScrollShowcase />

      <section className="relative py-24 sm:py-28 overflow-hidden" aria-labelledby="services">
        <div className="sv-live-surface" aria-hidden="true" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to right, hsl(270 12% 4% / 0.85) 0%, hsl(270 12% 4% / 0.4) 50%, transparent 100%)' }} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, hsl(270 12% 4% / 0.6) 0%, transparent 25%, transparent 70%, hsl(270 12% 4% / 0.9) 100%)' }} />
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <Reveal className="mb-14">
            <p className="text-primary text-[0.6rem] font-display tracking-[0.5em] uppercase mb-5"><T k="services.kicker" /></p>
            <h2 id="services" className="font-display text-3xl md:text-5xl font-bold text-foreground leading-tight">
              <T k="services.title1" /> <span className="prime-text prime-glow"><T k="services.title2" /></span>
            </h2>
          </Reveal>
          <ul className="service-deck grid sm:grid-cols-2 gap-5 p-0">
            {services.map((s, i) => (
              <li key={s} className="list-none">
                <Reveal delay={i * 0.09} className="glass-card h-full p-7 rounded-2xl group">
                  <Link href={`/packages?service=${s}#brief`} className="block"><ArrowUpRight className="float-right text-primary" aria-hidden="true" /><h3 className="font-display text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300"><T k={`services.${s}.t`} /></h3>
                  <p className="text-sm text-muted-foreground leading-relaxed"><T k={`services.${s}.d`} /></p></Link>
                  <Link className="guide-link" href={'/services/'+guides[i].slug}><T k="service.details" /> →</Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 sm:py-28 px-6 relative overflow-hidden" aria-labelledby="contact-cta">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 100%, hsl(280 85% 28% / 0.18) 0%, transparent 70%)' }} />
        <LivingScene scene="contact" image="/images/dragon-face.jpg" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Reveal className="glass-card p-10 sm:p-12 md:p-16 rounded-3xl text-center">
            <p className="text-primary text-[0.6rem] font-display tracking-[0.5em] uppercase mb-6"><T k="cta.kicker" /></p>
            <h2 id="contact-cta" className="font-display text-3xl md:text-5xl font-bold text-foreground mb-5 leading-tight"><T k="cta.title" /></h2>
            <p className="mb-10 max-w-md mx-auto text-muted-foreground leading-relaxed"><T k="cta.desc" /></p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="cinematic-btn-primary" data-cursor="hover"><T k="cta.whatsapp" /> <ArrowUpRight className="w-4 h-4 ml-1.5 opacity-80" aria-hidden="true" /></a>
              <Link href="/packages#brief" className="cinematic-btn-glass" data-cursor="hover"><T k="cta.packages" /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
