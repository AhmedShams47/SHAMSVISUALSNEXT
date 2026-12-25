import { pageMeta, Schema, pageGraph, studioId } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { plans } from '@/lib/plans';
import PackagesHero from '@/components/packages/PackagesHero';
import PricingCards from '@/components/packages/PricingCards';
import ComparisonTable from '@/components/packages/ComparisonTable';
import WhoIsThisFor from '@/components/packages/WhoIsThisFor';
import ProcessSection from '@/components/packages/ProcessSection';
import TrustBlock from '@/components/packages/TrustBlock';
import AddOns from '@/components/packages/AddOns';
import PackagesCTA from '@/components/packages/PackagesCTA';

export const metadata = pageMeta('/packages',"Website Design Prices in Bangladesh","Compare Shams Visuals website packages. Starter costs ৳25,000, Growth costs ৳65,000 and Premium starts at ৳150,000. Build a brief for a custom quote.");

export default function PackagesPage() {
  return (
    <>
      <Schema items={pageGraph('/packages','Website design packages','WebPage',{mainEntity:{'@type':'Service',name:'Website design and development',provider:{'@id':studioId},offers:plans.map(plan=>({'@type':'Offer',name:plan.name,url:SITE.url+'/packages#pricing',priceSpecification:{'@type':'PriceSpecification',priceCurrency:'BDT',...(plan.name==='Premium'?{minPrice:plan.amount}:{price:plan.amount})}}))}})}/>
      <PackagesHero />
      <PricingCards />
      <ComparisonTable />
      <WhoIsThisFor />
      <ProcessSection />
      <TrustBlock />
      <AddOns />
      <PackagesCTA />
    </>
  );
}
