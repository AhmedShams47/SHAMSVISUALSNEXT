import { notFound } from 'next/navigation';
import { services } from '@/lib/services';
import { projects } from '@/lib/projects-data';
import { SITE } from '@/lib/site';
import { pageMeta, pageGraph, Schema, studioId } from '@/lib/seo';
import ServiceView from '@/components/ServiceView';

type Props = {params:Promise<{slug:string}>};
export const dynamicParams = false;
export function generateStaticParams(){ return services.map(({slug})=>({slug})); }
async function resolveService({params}:Props){
  const {slug}=await params;
  const service=services.find(s=>s.slug===slug);
  if(!service) notFound();
  return service;
}
export async function generateMetadata(props:Props){
  const s=await resolveService(props);
  return pageMeta('/services/'+s.slug,s.title[0]+' in Dhaka',s.overview[0]);
}
export default async function ServicePage(props:Props){
  const s=await resolveService(props);
  const path='/services/'+s.slug;
  const example=projects.find(p=>p.id===s.example);
  if(!example) notFound();
  const service={ '@type':'Service', '@id':SITE.url+path+'#service', name:s.title[0],
    description:s.overview[0], url:SITE.url+path, serviceType:s.title[0],
    provider:{'@id':studioId}, areaServed:'Bangladesh' };
  return <>
    <Schema items={pageGraph(path,s.title[0],'WebPage',{mainEntity:service})}/>
    <ServiceView service={s} example={example}/>
  </>;
}
