import type { Metadata } from 'next';
import { SITE } from './site';

export const personId = SITE.url + '/#person';
export const studioId = SITE.url + '/#studio';
const websiteId = SITE.url + '/#website';
const address = { '@type':'PostalAddress', addressLocality:'Dhaka', addressCountry:'BD' };
const defaultImage = { src:'/images/og.jpg', width:1200, height:630 };

export const person = {
  '@type':'Person', '@id':personId, name:SITE.person, url:SITE.url+'/about',
  jobTitle:SITE.jobTitle, email:SITE.email, address, image:SITE.url+'/images/portrait-home.webp',
  knowsLanguage:['English','Bangla'], sameAs:[SITE.instagram,'https://github.com/AhmedShams47'],
  knowsAbout:['Web development','UI/UX design','Brand identity','Motion graphics','Video editing'],
};
export const identity = [
  person,
  { '@type':'Organization','@id':studioId,name:SITE.name,url:SITE.url+'/',founder:{'@id':personId},
    logo:SITE.url+'/images/v-logo.webp',address,email:SITE.email,telephone:SITE.phoneDisplay,sameAs:[SITE.facebook] },
  { '@type':'WebSite','@id':websiteId,url:SITE.url+'/',name:SITE.name,publisher:{'@id':studioId},inLanguage:'en' }
];

export function pageMeta(path:string, label:string, description:string, image=defaultImage, type:'article'|'website'='website'):Metadata {
  const title = label+' | '+SITE.name;
  const url = SITE.url+path;
  const preview={url:new URL(image.src,SITE.url).href,width:image.width,height:image.height,alt:label+' by '+SITE.person};
  return {
    title:{absolute:title},description,alternates:{canonical:url},
    openGraph:{type,url,title,description,siteName:SITE.name,locale:'en_US',images:[preview]},
    twitter:{card:'summary_large_image',title,description,images:[preview]},
  };
}

export function Schema({ items }: { items: object[] }) {
  const data = JSON.stringify({'@context':'https://schema.org','@graph':items}).replace(/</g,'\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:data}}/>;
}
export function pageGraph(path:string,name:string,type='WebPage',extra:object={}) {
  const url=SITE.url+path;
  const trail=[['Home','/'],[name,path]];
  return [
    {'@type':type,'@id':url+'#page',url,name,isPartOf:{'@id':websiteId},author:{'@id':personId},
      breadcrumb:{'@id':url+'#breadcrumbs'},...extra},
    {'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:trail.map(([label,href],i)=>({
      '@type':'ListItem',position:i+1,name:label,item:SITE.url+href
    }))}
  ];
}
