'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Mail, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { SITE } from '@/lib/site';

const serviceKeys = ['web','ui','brand','motion','social','video'];

export default function ProjectBrief({selection}:{selection:{plan:string}}) {
  const {plan} = selection;
  const {lang,t} = useLanguage();
  const l = (en:string,bn:string) => lang === 'bn' ? bn : en;
  const [step,setStep] = useState(0);
  const [services,setServices] = useState<string[]>([]);
  const [answers,setAnswers] = useState<Record<string,number>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(()=>{
    const key = new URLSearchParams(location.search).get('service');
    if(key && serviceKeys.includes(key)) setServices([key]);
  },[]);
  useEffect(()=>{ if(selection.plan) change(2); },[selection]);
  function change(next:number){
    setStep(next);
    requestAnimationFrame(()=>{
      heading.current?.focus({preventScroll:true});
      document.getElementById('brief')?.scrollIntoView({block:'start'});
    });
  }
  const fields = [
    {key:'goal', label:l('Main goal','মূল লক্ষ্য'), options:[l('Launch a brand','ব্র্যান্ড লঞ্চ'),l('Get enquiries','যোগাযোগ বাড়ানো'),l('Sell online','অনলাইনে বিক্রি'),l('Refresh my brand','ব্র্যান্ডের নতুন রূপ'),l('Fix a problem','সমস্যার সমাধান')]},
    {key:'style',label:l('Visual style','ডিজাইনের ধরন'),options:[l('Minimal','মিনিমাল'),l('Classic','ক্লাসিক'),l('Bold','বোল্ড'),l('Cinematic 3D','সিনেম্যাটিক ৩ডি'),l('Guide me','পরামর্শ চাই')]},
    {key:'time',label:l('Preferred timing','কবে চান'),options:[l('Within two weeks','দুই সপ্তাহের মধ্যে'),l('This month','এই মাসে'),l('Flexible','সুবিধামতো')]},
    {key:'budget',label:l('Budget in BDT','বাজেট (টাকা)'),options:[l('Under 25,000','২৫ হাজারের নিচে'),l('25,000 to 65,000','২৫ থেকে ৬৫ হাজার'),l('Above 65,000','৬৫ হাজারের বেশি'),l('Need a quote','দাম জানতে চাই')]}
  ];
  const summary = [
    [l('Services','সার্ভিস'),services.map(k=>t('services.'+k+'.t')).join(', ')],
    ...fields.map(f=>[f.label,f.options[answers[f.key]]]),
    [l('Website package','ওয়েবসাইট প্যাকেজ'),plan]
  ].filter(row=>row[1]);
  const message = encodeURIComponent([l('Hi Ahmed, can we discuss my project?','হ্যালো আহমেদ, আমার কাজ নিয়ে কথা বলতে চাই।'), ...summary.map(row=>row.join(' · ')),l('Please confirm the scope, cost and timing.','কাজের পরিধি, খরচ ও সময় জানাবেন।')].join('\n'));
  const faq = [
    [l('What does a website cost?','ওয়েবসাইটের দাম কত?'),l('Starter is ৳25,000. Growth is ৳65,000. Premium starts at ৳150,000. Other services are quoted separately.','স্টার্টার ২৫ হাজার, গ্রোথ ৬৫ হাজার এবং প্রিমিয়াম ১ লাখ ৫০ হাজার টাকা থেকে শুরু। অন্য সার্ভিসের দাম আলাদা।')],
    [l('Can I book one service?','শুধু একটি সার্ভিস নিতে পারি?'),l('Yes. Select the service above and request a quote without choosing a website package.','হ্যাঁ। উপরে সার্ভিস বেছে নিন। ওয়েবসাইটের প্যাকেজ নিতে হবে না।')],
    [l('How do I get support?','কীভাবে সহায়তা পাব?'),l('Choose “Fix a problem” in your brief. Include your website link and a screenshot in your email.','ব্রিফে সমস্যার সমাধান বাছুন। ইমেইলে সাইটের লিংক ও স্ক্রিনশট দিন।')]
  ];
  return <section id="brief" className="mx-auto max-w-5xl px-4 py-6">
    <div className="brief-panel rounded-3xl p-5 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="flex gap-2 items-center text-primary"><Sparkles size={17}/>{l('Project brief','প্রজেক্ট ব্রিফ')} · 0{step+1} / 03</span>
        <a href="#pricing" className="underline underline-offset-4">{l('See website prices','ওয়েবসাইটের দাম')}</a>
      </div>
      <div className="my-5 flex gap-2" aria-hidden="true">{[0,1,2].map(i=><div key={i} className={'h-1 rounded-full flex-1 '+(step>=i?'bg-primary':'bg-white/10')}/>)}</div>
      <h2 tabIndex={-1} ref={heading} className="font-display text-3xl sm:text-5xl mb-5 outline-none">
        {[l('What do you need?','কী কাজ করাতে চান?'),l('What matters most?','আপনার পছন্দ কী?'),l('Review your brief','ব্রিফ দেখে নিন')][step]}
      </h2>
      {step===0 && <>
        <p className="text-muted-foreground mb-4">{l('Choose as many services as you like.','একাধিক সার্ভিস বেছে নিতে পারেন।')}</p>
        <div className="grid sm:grid-cols-2 gap-2">{serviceKeys.map(k=>{
          const active=services.includes(k);
          return <button key={k} className="brief-option flex justify-between items-center gap-2 text-left" aria-pressed={active} onClick={()=>setServices(active?services.filter(s=>s!==k):[...services,k])}>
            {t('services.'+k+'.t')}{active?<Check size={18}/>:<span aria-hidden="true">+</span>}
          </button>;
        })}</div>
      </>}
      {step===1 && fields.map(f=><fieldset key={f.key} className="mb-5">
        <legend className="mb-2 font-semibold">{f.label}</legend>
        <div className="flex flex-wrap gap-2">{f.options.map((option,i)=><button key={i} className="brief-option" aria-pressed={answers[f.key]===i} onClick={()=>setAnswers({...answers,[f.key]:answers[f.key]===i?-1:i})}>{option}</button>)}</div>
      </fieldset>)}
      {step===2 && <>
        <dl>{summary.map(([label,value])=><div key={label} className="py-3 border-b border-white/10 sm:flex justify-between gap-6"><dt className="text-muted-foreground shrink-0">{label}</dt><dd className="sm:text-right">{value}</dd></div>)}</dl>
        <p className="my-5 text-sm">{l('Your draft opens in your app. Press send there to reach me.','আপনার অ্যাপে খসড়া খুলবে। আমাকে পাঠাতে সেখানে সেন্ড চাপুন।')}</p>
        <div className="flex flex-wrap gap-3">
          <a className="cinematic-btn-primary gap-2" href={'mailto:'+SITE.email+'?subject=Shams%20Visuals%20Project%20Brief&body='+message}><Mail size={17}/>{l('Open email','ইমেইল খুলুন')}</a>
          <a className="cinematic-btn-glass gap-2" target="_blank" rel="noopener noreferrer" href={SITE.whatsapp+'?text='+message}><MessageCircle size={17}/>WhatsApp</a>
        </div>
      </>}
      <div className="flex flex-wrap gap-4 items-center mt-6">
        {step>0 && <button className="py-3" onClick={()=>change(step-1)}>{l('Back','পেছনে')}</button>}
        {step<2 && <button className="cinematic-btn-primary gap-2" onClick={()=>change(step+1)}>{step===1?l('Review brief','ব্রিফ দেখুন'):services.length?l('Continue','পরবর্তী'):l('Help me choose','পরামর্শ চাই')} <ArrowUpRight size={16}/></button>}
        {step===2 && <a className="text-primary" href="#pricing">{l('Compare packages','প্যাকেজ তুলনা করুন')}</a>}
      </div>
    </div>
    <div className="mt-6 px-3">{faq.map(([q,a])=><details key={q} className="border-b border-white/10 py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-muted-foreground">{a}</p></details>)}</div>
  </section>;
}
