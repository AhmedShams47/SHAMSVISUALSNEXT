import { SITE } from '@/lib/site';
import { projects } from '@/lib/projects-data';
import { services } from '@/lib/services';

export const dynamic = 'force-static';
export function GET() {
  const root=SITE.url;
  const lines=[
    '# '+SITE.name,
    '',
    '> Ahmed Shams is an independent web developer and UI/UX designer in Dhaka, Bangladesh. He works in English and Bangla.',
    '',
    '## Services',
    ...services.map(s=>'- ['+s.title[0]+']('+root+'/services/'+s.slug+'): '+s.overview[0]),
    '',
    '## Working together',
    '- [About Ahmed Shams]('+root+'/about): Process and contact details.',
    '- [Website packages and project brief]('+root+'/packages): Prices in Bangladeshi taka. Other services are quoted individually.',
    '',
    '## Independent website concepts',
    ...projects.map(p=>'- ['+p.headline+']('+root+'/projects/'+p.id+'): '+p.summary),
    ''
  ];
  return new Response(lines.join('\n'),{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
