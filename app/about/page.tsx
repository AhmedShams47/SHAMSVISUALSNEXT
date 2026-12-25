import { pageMeta, Schema, pageGraph, person } from '@/lib/seo';
import LocalText from '@/components/LocalText';
import Link from 'next/link';
import { Instagram, Facebook, Mail, Phone } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import T from '@/components/T';
import PortraitOrbit from '@/components/PortraitOrbit';
import LazyVideo from '@/components/LazyVideo';
import { SITE } from '@/lib/site';

export const metadata = pageMeta('/about',"Ahmed Shams, Web Designer & Developer in Dhaka","Meet Ahmed Shams, founder of Shams Visuals. See his design process, development tools and how to discuss a project in English or Bangla.");

const steps = [
  { n: '01', t: 'Discovery', d: 'We talk on WhatsApp or a call: your brand, your audience, what the site or visual has to achieve.' },
  { n: '02', t: 'Plan', d: 'I map the structure, content and milestones, and agree scope and timing before any design starts.' },
  { n: '03', t: 'Design', d: 'I share layouts and type choices early so you can tell me what feels right.' },
  { n: '04', t: 'Build', d: 'Developed responsively, with media optimised so pages open quickly on mobile data.' },
  { n: '05', t: 'Launch', d: 'Testing, small fixes, going live, and a handover so you know how everything works.' },
];

const contacts = [
  { icon: Phone, label: 'WhatsApp', href: SITE.whatsapp, note: 'Fastest reply', hover: 'hover:text-green-400' },
  { icon: Instagram, label: 'Instagram', href: SITE.instagram, note: 'References and quick ideas', hover: 'hover:text-pink-400' },
  { icon: Facebook, label: 'Facebook', href: SITE.facebook, note: 'Message on Facebook', hover: 'hover:text-blue-400' },
  { icon: Mail, label: 'Email', href: `mailto:${SITE.email}`, note: 'For a detailed brief', hover: 'hover:text-primary' },
];

const facts = [
  ['Based in', SITE.location],
  ['Works in', 'English and Bangla'],
  ['Focus', 'Web, UI/UX, branding, motion'],
  ['Stack', 'React, Next.js, Tailwind, Framer Motion'],
];

export default function AboutPage() {
  return (
    <>
      <Schema items={pageGraph('/about','About Ahmed Shams','ProfilePage',{mainEntity:person})}/>
      <section className="relative isolate overflow-hidden min-h-[68svh] md:min-h-[78svh] flex flex-col items-center justify-center pt-32 pb-14 px-6 about-orbit-hero"><PortraitOrbit />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <Reveal trigger="hero">
            <p className="text-primary text-xs font-display tracking-[0.35em] mb-4 uppercase"><LocalText text={"About"}/></p>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
              <T k="about.title" /> <span className="prime-text prime-glow">Ahmed Shams</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="studio-bio py-10 px-6 max-w-6xl mx-auto" aria-labelledby="who">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
          <Reveal className="flex-1 glass-card p-8 md:p-12 rounded-3xl">
            <h2 id="who" className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              <T k="about.who.title" /> <span className="text-primary"><T k="about.who.title2" /></span>
            </h2>
            <p className="text-lg font-medium leading-relaxed text-muted-foreground mb-6"><T k="about.who.p1" /></p>
            <p className="text-lg font-medium leading-relaxed text-muted-foreground"><T k="about.who.p2" /></p>
            <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
              {facts.map(([k, v]) => (
                <div key={k}><dt className="text-[0.6rem] font-display tracking-[0.3em] uppercase text-muted-foreground mb-1"><LocalText text={k}/></dt><dd className="text-foreground"><LocalText text={v}/></dd></div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="w-full max-w-sm mx-auto lg:mx-0 lg:w-80 xl:w-96 flex-shrink-0">
            <div className="visual-verse relative rounded-3xl overflow-hidden border border-white/8" style={{ aspectRatio: '9/14' }}>
              <LazyVideo mp4Src="/videos/particle-transition.mp4" poster="/images/portrait-home.webp" loop rootMargin="0px" pauseWhenHidden objectFit="cover" playbackRate={0.8} videoFilter="brightness(0.85) contrast(1.05) saturate(1.1)" className="absolute inset-0 w-full h-full" />
              <div className="absolute z-[6] bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="font-display text-sm font-bold text-white">Visual Verse</p>
                <p className="text-[0.65rem] text-white/60 tracking-[0.2em]"><LocalText text={"CREATIVE MOTION STUDY"}/></p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative py-24 md:py-36 min-h-[75svh] overflow-hidden" aria-labelledby="process">
        <LazyVideo mp4Src="/videos/ambient-process.mp4" poster="/images/poster-1080.jpg" loop rootMargin="0px" pauseWhenHidden playbackRate={0.8} objectFit="cover" videoFilter="brightness(0.6) saturate(0.95)" className="absolute inset-0 w-full h-full" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, hsl(270 12% 4% / 0.92) 0%, hsl(270 12% 4% / 0.45) 30%, hsl(270 12% 4% / 0.45) 70%, hsl(270 12% 4% / 0.95) 100%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <Reveal className="mb-12">
            <p className="text-primary text-[0.6rem] font-display tracking-[0.5em] uppercase mb-4"><LocalText text={"How a project runs"}/></p>
            <h2 id="process" className="font-display text-3xl md:text-4xl font-bold text-foreground"><LocalText text={"From first message to"}/> <span className="text-primary"><LocalText text={"launch"}/></span></h2>
          </Reveal>
          <ol className="p-0">
            {steps.map((s, i) => (
              <li key={s.n} className="list-none">
                <Reveal delay={i * 0.06} className="grid grid-cols-[3.5rem_1fr] sm:grid-cols-[5rem_1fr_2fr] gap-x-4 gap-y-1 py-6 border-t border-white/10 items-baseline">
                  <span className="font-display text-2xl sm:text-3xl text-primary/70">{s.n}</span>
                  <h3 className="font-display text-lg font-bold text-foreground"><LocalText text={s.t}/></h3>
                  <p className="col-start-2 sm:col-start-3 text-base md:text-lg font-medium text-muted-foreground leading-relaxed"><LocalText text={s.d}/></p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="location-title">
        <div className="max-w-5xl mx-auto">
          <Reveal className="mb-8">
            <p className="text-primary text-xs font-bold tracking-widest uppercase"><T k="location.kicker" /></p>
            <h2 id="location-title" className="font-display text-3xl md:text-5xl font-bold mt-3"><T k="location.title" /></h2>
            <p className="text-muted-foreground mt-3"><T k="location.desc" /></p>
          </Reveal>
          <div className="glass-card p-3 md:p-5">
            <iframe title="ShamsVisuals · Dilu Road, Moghbazar" src="https://www.openstreetmap.org/export/embed.html?bbox=90.40031%2C23.75016%2C90.40291%2C23.75176&amp;layer=mapnik&amp;marker=23.7509625%2C90.401609375" loading="lazy" referrerPolicy="no-referrer" className="sv-dark-map w-full h-[340px] md:h-[460px] rounded-xl border-0" />
            <div className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div><span className="font-semibold">Shams Visuals · Dilu Road, Moghbazar, Dhaka</span></div>
              <a href="https://www.google.com/maps/search/?api=1&amp;query=23.7509625%2C90.401609375" target="_blank" rel="noopener noreferrer" className="cinematic-btn-glass"><T k="location.open" /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6" aria-labelledby="contact">
        <div className="max-w-4xl mx-auto">
          <Reveal className="glass-card p-8 md:p-12 rounded-3xl text-center">
            <h2 id="contact" className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4"><LocalText text={"Let's talk about your"}/> <span className="text-primary"><LocalText text={"project"}/></span></h2>
            <p className="text-lg leading-relaxed mb-8 max-w-2xl mx-auto text-muted-foreground"><LocalText text={"Tell me what you're building. WhatsApp is the fastest way; every message comes straight to me."}/></p>
            <ul className="grid sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-8 p-0">
              {contacts.map((c) => (
                <li key={c.label} className="list-none">
                  <a href={c.href} target="_blank" rel="noopener noreferrer" data-cursor="hover" className={`flex flex-col items-center gap-2 p-5 glass-card rounded-xl text-muted-foreground ${c.hover} transition-all duration-300 hover:border-primary/50 hover:-translate-y-0.5`}>
                    <span className="flex items-center gap-2"><c.icon className="w-4 h-4" aria-hidden="true" /><span className="font-display font-semibold text-foreground">{c.label}</span></span>
                    <span className="text-xs text-muted-foreground"><LocalText text={c.note}/></span>
                  </a>
                </li>
              ))}
            </ul>
            <Link href="/packages" className="cinematic-btn-primary inline-flex" data-cursor="hover"><LocalText text={"View packages"}/></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
