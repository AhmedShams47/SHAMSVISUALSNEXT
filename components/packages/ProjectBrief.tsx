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
    {key:'goal', label:l('Main Goal','মূল লক্ষ্য'), options:[l('Launch A Brand','ব্র্যান্ড লঞ্চ'),l('Get Enquiries','যোগাযোগ বাড়ানো'),l('Sell Online','অনলাইনে বিক্রি'),l('Refresh My Brand','ব্র্যান্ডের নতুন রূপ'),l('Fix A Problem','সমস্যার সমাধান')]},
    {key:'style',label:l('Visual Style','ডিজাইনের ধরন'),options:[l('Minimal','মিনিমাল'),l('Classic','ক্লাসিক'),l('Bold','বোল্ড'),l('Cinematic 3D','সিনেম্যাটিক ৩ডি'),l('Guide Me','পরামর্শ চাই')]},
    {key:'time',label:l('Preferred Timing','কবে চান'),options:[l('Within Two Weeks','দুই সপ্তাহের মধ্যে'),l('This Month','এই মাসে'),l('Flexible','সুবিধামতো')]},
    {key:'budget',label:l('Budget In BDT','বাজেট (টাকা)'),options:[l('Under 25,000','২৫ হাজারের নিচে'),l('25,000 To 65,000','২৫ থেকে ৬৫ হাজার'),l('Above 65,000','৬৫ হাজারের বেশি'),l('Need A Quote','দাম জানতে চাই')]}
  ];
  const summary = [
    [l('Services','সার্ভিস'),services.map(k=>t('services.'+k+'.t')).join(', ')],
    ...fields.map(f=>[f.label,f.options[answers[f.key]]]),
    [l('Website Package','ওয়েবসাইট প্যাকেজ'),plan]
  ].filter(row=>row[1]);
  const message = encodeURIComponent([l('Hi Ahmed, Can We Discuss My Project?','হ্যালো আহমেদ, আমার কাজ নিয়ে কথা বলতে চাই।'), ...summary.map(row=>row.join(' · ')),l('Please Confirm The Scope, Cost And Timing.','কাজের পরিধি, খরচ ও সময় জানাবেন।')].join('\n'));
  const faq = [
    [l('What Does A Website Cost?','ওয়েবসাইটের দাম কত?'),l('Starter Is ৳25,000. Growth Is ৳65,000. Premium Starts At ৳150,000. Other Services Are Quoted Separately.','স্টার্টার ২৫ হাজার, গ্রোথ ৬৫ হাজার এবং প্রিমিয়াম ১ লাখ ৫০ হাজার টাকা থেকে শুরু। অন্য সার্ভিসের দাম আলাদা।')],
    [l('Can I Book One Service?','শুধু একটি সার্ভিস নিতে পারি?'),l('Yes. Select The Service Above And Request A Quote Without Choosing A Website Package.','হ্যাঁ। উপরে সার্ভিস বেছে নিন। ওয়েবসাইটের প্যাকেজ নিতে হবে না।')],
    [l('How Do I Get Support?','কীভাবে সহায়তা পাব?'),l('Choose Fix A Problem In Your Brief. Include Your Website Link And A Screenshot In Your Email.','ব্রিফে সমস্যার সমাধান বাছুন। ইমেইলে সাইটের লিংক ও স্ক্রিনশট দিন।')]
  ];
  return <section id="brief" className="mx-auto max-w-5xl px-4 py-6">
    <div className="brief-panel rounded-3xl p-5 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="flex gap-2 items-center text-primary"><Sparkles size={17}/>{l('Project Brief','প্রজেক্ট ব্রিফ')} · 0{step+1} / 03</span>
        <a href="#pricing" className="underline underline-offset-4">{l('See Website Prices','ওয়েবসাইটের দাম')}</a>
      </div>
      <div className="my-5 flex gap-2" aria-hidden="true">{[0,1,2].map(i=><div key={i} className={'h-1 rounded-full flex-1 '+(step>=i?'bg-primary':'bg-white/10')}/>)}</div>
      <h2 tabIndex={-1} ref={heading} className="font-display text-3xl sm:text-5xl mb-5 outline-none">
        {[l('What Do You Need?','কী কাজ করাতে চান?'),l('What Matters Most?','আপনার পছন্দ কী?'),l('Review Your Brief','ব্রিফ দেখে নিন')][step]}
      </h2>
      {step===0 && <>
        <p className="text-muted-foreground mb-4">{l('Choose As Many Services As You Like.','একাধিক সার্ভিস বেছে নিতে পারেন।')}</p>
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
        <p className="my-5 text-sm">{l('Your Draft Opens In Your App. Press Send There To Reach Me.','আপনার অ্যাপে খসড়া খুলবে। আমাকে পাঠাতে সেখানে সেন্ড চাপুন।')}</p>
        <div className="flex flex-wrap gap-3">
          <a className="cinematic-btn-primary gap-2" href={'mailto:'+SITE.email+'?subject=Shams%20Visuals%20Project%20Brief&body='+message}><Mail size={17}/>{l('Open Email','ইমেইল খুলুন')}</a>
          <a className="cinematic-btn-glass gap-2" target="_blank" rel="noopener noreferrer" href={SITE.whatsapp+'?text='+message}><MessageCircle size={17}/>WhatsApp</a>
        </div>
      </>}
      <div className="flex flex-wrap gap-4 items-center mt-6">
        {step>0 && <button className="py-3" onClick={()=>change(step-1)}>{l('Back','পেছনে')}</button>}
        {step<2 && <button className="cinematic-btn-primary gap-2" onClick={()=>change(step+1)}>{step===1?l('Review Brief','ব্রিফ দেখুন'):services.length?l('Continue','পরবর্তী'):l('Help Me Choose','পরামর্শ চাই')} <ArrowUpRight size={16}/></button>}
        {step===2 && <a className="text-primary" href="#pricing">{l('Compare Packages','প্যাকেজ তুলনা করুন')}</a>}
      </div>
    </div>
    <div className="mt-6 px-3">{faq.map(([q,a])=><details key={q} className="border-b border-white/10 py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-muted-foreground">{a}</p></details>)}</div>
  </section>;
}
