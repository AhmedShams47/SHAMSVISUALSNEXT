import type { StaticImageData } from 'next/image';
import realEstateImg from '@/assets/projects/real-estate.jpg';
import perfumeImg from '@/assets/projects/perfume.jpg';
import jewelryImg from '@/assets/projects/jewelry.jpg';
import watchesImg from '@/assets/projects/watches.jpg';
import fashionImg from '@/assets/projects/fashion.jpg';
import pharmaceuticalImg from '@/assets/projects/pharmaceutical.jpg';
import fitnessImg from '@/assets/projects/fitness.jpg';
import electronicsImg from '@/assets/projects/electronics.jpg';
import makeupImg from '@/assets/projects/makeup.jpg';
import footwearImg from '@/assets/projects/footwear.jpg';
import agencyImg from '@/assets/projects/agency.jpg';
import automotiveImg from '@/assets/projects/automotive.jpg';
import motorcycleImg from '@/assets/projects/motorcycle.jpg';

export interface Project {
  id: string;
  title: string;
  industry: string;
  headline: string;
  summary: string;
  category: string;
  image: StaticImageData;
  demoUrl: string;
  caseStudy: {
    clientType: string;
    problem: string;
    solution: string;
    features: string[];
    results: string;
  };
}

export const categories = [
  'All',
  'Real Estate',
  'Beauty',
  'Luxury',
  'Fashion',
  'Healthcare',
  'Fitness',
  'Technology',
  'Automotive',
  'Creative',
];

export const projects: Project[] = [
  {
    id: 'real-estate-visuals',
    title: 'Real Estate Visuals',
    industry: 'Real Estate',
    headline: "Real estate website design",
    summary: "A property gallery pairs each home with its floor plan so visitors can check the layout before making an enquiry.",
    category: 'Real Estate',
    image: realEstateImg,
    demoUrl: 'https://apex-residences.vercel.app',
    caseStudy: {
      clientType: 'Real Estate / Property Development',
      problem: 'Property businesses need a modern digital platform to showcase luxury properties and capture high value leads from potential buyers.',
      solution: 'A premium, immersive property showcase with cinematic visuals, interactive floor plans, and a seamless inquiry system. Ready to deploy for your real estate brand.',
      features: ['Property showcase gallery', 'Lead capture forms', 'WhatsApp integration', 'Virtual tour ready', 'SEO optimized', 'Speed optimized'],
      results: "A buyer can check both the layout and the photos before asking for a viewing.",
    },
  },
  {
    id: 'perfume-brand-visuals',
    title: 'Perfume Brand Visuals',
    industry: 'Perfume & Beauty',
    headline: "Perfume store website design",
    summary: "Fragrance notes and close-up photography guide shoppers from the collection to a single bottle.",
    category: 'Beauty',
    image: perfumeImg,
    demoUrl: 'https://scented-sanctuary.vercel.app',
    caseStudy: {
      clientType: 'Perfume / Beauty Brand',
      problem: 'Fragrance brands need an online presence that matches the sensory elegance of their products.',
      solution: 'An atmospheric, visually rich ecommerce experience that evokes emotion and luxury. Perfect for perfume and beauty brands looking to sell online.',
      features: ['Product showcase', 'Ecommerce ready', 'WhatsApp ordering', 'Brand storytelling', 'Mobile optimized', 'SEO structure'],
      results: "Fragrance notes give shoppers a way to compare scents when they cannot try a sample.",
    },
  },
  {
    id: 'jewelry-store-visuals',
    title: 'Jewelry Store Visuals',
    industry: 'Luxury Jewelry',
    headline: "Jewelry store website design",
    summary: "Large product portraits put the metalwork and stone settings in focus, with an enquiry link beside each piece.",
    category: 'Luxury',
    image: jewelryImg,
    demoUrl: 'https://gilded-legacy-studio.vercel.app',
    caseStudy: {
      clientType: 'Luxury Jewelry / Studio',
      problem: 'Jewelry businesses need a digital storefront that reflects the craftsmanship and prestige of handmade pieces.',
      solution: 'A premium showcase with rich imagery, elegant typography, and a seamless browsing experience. Designed to make a jewelry brand feel like a premium destination.',
      features: ['Collection showcase', 'Inquiry system', 'WhatsApp integration', 'High res galleries', 'CMS ready', 'Speed optimized'],
      results: "Consistent image sizes let shoppers compare the shape and setting of each piece.",
    },
  },
  {
    id: 'watch-brand-visuals',
    title: 'Watch Brand Visuals',
    industry: 'Watches',
    headline: "Luxury watch website design",
    summary: "A dark dial against a quiet backdrop draws attention to the hands, markers and finish of each watch.",
    category: 'Luxury',
    image: watchesImg,
    demoUrl: 'https://aura-timepieces.vercel.app',
    caseStudy: {
      clientType: 'Watch / Luxury Accessories',
      problem: 'Watch brands need to present their collection with maximum visual impact online to compete with established retailers.',
      solution: 'A sleek, dark themed showcase that highlights each timepiece with cinematic detail. Built to drive direct purchases and inquiries for your watch brand.',
      features: ['Product catalog', 'Detail zoom views', 'WhatsApp ordering', 'Brand narrative', 'Responsive design', 'SEO optimized'],
      results: "Keeping controls away from the dial preserves detail in the hands and markers.",
    },
  },
  {
    id: 'fashion-brand-visuals',
    title: 'Fashion Brand Visuals',
    industry: 'Fashion',
    headline: "Fashion store website design",
    summary: "An editorial lookbook leads from full outfits to the individual pieces in the collection.",
    category: 'Fashion',
    image: fashionImg,
    demoUrl: 'https://elysian-realm.vercel.app',
    caseStudy: {
      clientType: 'Fashion / Clothing Brand',
      problem: 'Fashion brands need an editorial quality website that matches the sophistication of their collections.',
      solution: 'A fashion forward digital experience with dramatic visuals, smooth transitions, and layouts inspired by luxury fashion magazines. Tailored for your clothing brand.',
      features: ['Lookbook gallery', 'Collection pages', 'WhatsApp integration', 'Social media links', 'Mobile first', 'Speed optimized'],
      results: "The collection tells a story while each piece remains easy to find.",
    },
  },
  {
    id: 'pharma-visuals',
    title: 'Pharmaceutical Visuals',
    industry: 'Pharmaceutical',
    headline: "Pharmacy website design",
    summary: "A clear product directory helps people find medicine information and contact the right team.",
    category: 'Healthcare',
    image: pharmaceuticalImg,
    demoUrl: 'https://arogya-nexus.vercel.app',
    caseStudy: {
      clientType: 'Pharmaceutical / Healthcare',
      problem: 'Healthcare companies need a trustworthy digital platform to present products and services to professionals and patients.',
      solution: 'A clean, authoritative website with clear information architecture, trust indicators, and easy contact pathways. Built for healthcare and pharmaceutical brands.',
      features: ['Product information', 'Service pages', 'Contact system', 'Trust indicators', 'Accessibility focused', 'SEO optimized'],
      results: "Grouping products by category gives visitors an alternative to searching by name.",
    },
  },
  {
    id: 'fitness-gym-visuals',
    title: 'Fitness & Gym Visuals',
    industry: 'Fitness & Gym',
    headline: "Gym website and membership design",
    summary: "Visitors can compare membership options, choose a training programme and book a session.",
    category: 'Fitness',
    image: fitnessImg,
    demoUrl: 'https://fitnex-forge-hub.vercel.app',
    caseStudy: {
      clientType: 'Fitness / Gym',
      problem: 'Gyms and fitness brands need an energetic online presence to attract new members and showcase facilities.',
      solution: 'A high energy, visually dynamic website with bold imagery, membership tiers, and seamless booking. Designed for gyms, trainers, and fitness brands.',
      features: ['Membership plans', 'Class schedules', 'WhatsApp booking', 'Trainer profiles', 'Mobile optimized', 'Lead capture'],
      results: "Placing programme details alongside memberships helps visitors decide which plan to ask about.",
    },
  },
  {
    id: 'electronics-tech-visuals',
    title: 'Electronics & Tech Visuals',
    industry: 'Electronics',
    headline: "Electronics website design",
    summary: "Product photos lead into side-by-side specs so buyers can compare devices before getting in touch.",
    category: 'Technology',
    image: electronicsImg,
    demoUrl: 'https://lumina-tech-phi.vercel.app',
    caseStudy: {
      clientType: 'Electronics / Technology',
      problem: 'Tech brands need a modern platform to showcase products with detailed specifications and easy purchasing.',
      solution: 'A futuristic, product centric website with detailed spec pages, comparison tools, and streamlined inquiry flows. Perfect for electronics and tech brands.',
      features: ['Product catalog', 'Spec comparison', 'WhatsApp ordering', 'Search functionality', 'Responsive design', 'Speed optimized'],
      results: "Consistent labels make it easier to check the same feature across several devices.",
    },
  },
  {
    id: 'makeup-skincare-visuals',
    title: 'Makeup & Skincare Visuals',
    industry: 'Makeup & Skincare',
    headline: "Skincare store website design",
    summary: "Close-ups show how each formula looks and feels, with ingredients alongside the product.",
    category: 'Beauty',
    image: makeupImg,
    demoUrl: 'https://aura-glow-collective.vercel.app',
    caseStudy: {
      clientType: 'Makeup / Skincare',
      problem: 'Beauty brands need an online experience that captures the luxurious feel of their skincare and makeup products.',
      solution: 'An elegant, warm toned showcase that highlights product textures and ingredients. Designed to drive sales for makeup and skincare brands.',
      features: ['Product showcase', 'Ingredient details', 'WhatsApp ordering', 'Reviews section', 'Mobile optimized', 'SEO structure'],
      results: "Pairing a close-up with an ingredient list gives shoppers two ways to assess a formula.",
    },
  },
  {
    id: 'footwear-brand-visuals',
    title: 'Footwear Brand Visuals',
    industry: 'Footwear',
    headline: "Footwear store website design",
    summary: "A bold collection grid lets shoppers move from the latest drop to a closer look at each shoe.",
    category: 'Fashion',
    image: footwearImg,
    demoUrl: 'https://aura-footwear.vercel.app',
    caseStudy: {
      clientType: 'Footwear / Retail',
      problem: 'Footwear brands need a sleek digital storefront that showcases their collection with streetwear energy.',
      solution: 'A bold, contemporary ecommerce experience with dynamic product displays. Built to convert browsers into buyers for your shoe brand.',
      features: ['Product catalog', 'Size guides', 'WhatsApp ordering', 'Collection filters', 'Mobile first', 'Speed optimized'],
      results: "Repeating the camera angle makes silhouettes easier to compare.",
    },
  },
  {
    id: 'agency-portfolio-visuals',
    title: 'Agency Portfolio Visuals',
    industry: 'Creative Agency',
    headline: "Creative agency portfolio design",
    summary: "A project-led portfolio introduces the team through its work and gives prospective clients a place to start a brief.",
    category: 'Creative',
    image: agencyImg,
    demoUrl: 'https://lumina-canvas-green.vercel.app',
    caseStudy: {
      clientType: 'Creative Agency / Studio',
      problem: 'Creative agencies need a portfolio website that demonstrates capabilities and attracts high value clients.',
      solution: 'An immersive, award worthy portfolio with case studies, team profiles, and compelling narrative. Perfect for agencies that want to stand out.',
      features: ['Portfolio showcase', 'Case studies', 'Team section', 'Contact forms', 'Blog ready', 'SEO optimized'],
      results: "Project examples give a potential client a specific reference when writing a brief.",
    },
  },
  {
    id: 'automotive-showroom-visuals',
    title: 'Abul Motors Works',
    industry: 'Automotive',
    headline: "Abul Motors Works · Dhaka workshop website",
    summary: "Drivers in Moghbazar can check repair services, locate the workshop and call from the same page.",
    category: 'Automotive',
    image: automotiveImg,
    demoUrl: 'https://abul-motors-and-works.vercel.app',
    caseStudy: {
      clientType: 'Car service and repair workshop',
      problem: 'Drivers in Dhaka need to find a workshop, understand what it repairs and know how to get in touch.',
      solution: 'I put the workshop’s services, Moghbazar location and contact options at the centre of the mobile experience.',
      features: ['Repair services', 'Workshop location', 'Mobile contact options'],
      results: "Prioritising the phone link and the Moghbazar address shortens the path from a service question to a call or visit.",
    },
  },
  {
    id: 'motorcycle-brand-visuals',
    title: 'Motorcycle Brand Visuals',
    industry: 'Motorcycles',
    headline: "Motorcycle marketplace design",
    summary: "Riders can explore each bike, compare technical details and request a test ride.",
    category: 'Automotive',
    image: motorcycleImg,
    demoUrl: 'https://apex-rides.vercel.app',
    caseStudy: {
      clientType: 'Motorcycle / Powersports',
      problem: 'Motorcycle brands need an adrenaline fueled website that captures the thrill and engineering of their lineup.',
      solution: 'A bold, dynamic showcase with cinematic imagery and detailed spec sheets. Designed to excite motorcycle enthusiasts and drive test ride bookings.',
      features: ['Bike showcase', 'Spec comparison', 'WhatsApp inquiry', 'Dealer locator', 'Mobile optimized', 'SEO structure'],
      results: "Separating specifications from large photographs keeps the comparison readable on small screens.",
    },
  },
];
