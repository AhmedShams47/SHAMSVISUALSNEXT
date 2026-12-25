import type { MetadataRoute } from 'next';
import { projects } from '@/lib/projects-data';
import { services } from '@/lib/services';
import { SITE } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {url:SITE.url+'/',images:[SITE.url+'/images/portrait-home.webp']},
    {url:SITE.url+'/about',images:[SITE.url+'/images/portrait-orbit.webp']},
    {url:SITE.url+'/projects'},
    {url:SITE.url+'/packages'},
    ...services.map(s=>({url:SITE.url+'/services/'+s.slug})),
    ...projects.map(p=>({url:SITE.url+'/projects/'+p.id,images:[new URL(p.image.src,SITE.url).href]})),
  ];
}
