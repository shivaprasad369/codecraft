export type Service = {
  title: string;
  description: string;
  eyebrow: string;
};

export type Project = {
  title: string;
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  industry: string;
  result: string;
  tags: string[];
  slug: string;
  accent: string;
  image: string;
  gallery: string[];
  metrics: string[];
  sections: string[];
};

export type BlogPost = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  slug: string;
  readTime: string;
  image: string;
  content: string[];
};

export type Review = {
  quote: string;
  name: string;
  role: string;
  rating: string;
  avatar: string;
};

export const images = {
  hero: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
  studio: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85',
  code: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
  contact: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85',
  footer: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85',
};

export const hero = {
  eyebrow: 'Next.js websites for serious digital brands',
  title: 'Clean company websites with sharp portfolio storytelling.',
  description:
    'Codecrafter.js designs and builds responsive, SEO-ready websites for companies that need to look credible, move smoothly, and turn project work into trust.',
  cta: 'Start a project',
};

export const services: Service[] = [
  {
    title: 'Company website design',
    description: 'Modern visual systems, conversion-focused sections, and responsive layouts built around your offer.',
    eyebrow: '01',
  },
  {
    title: 'Project showcase systems',
    description: 'Case-study cards, project metrics, and gallery sections that make your work easy to scan and remember.',
    eyebrow: '02',
  },
  {
    title: 'SEO-ready content structure',
    description: 'Metadata, semantic pages, blog architecture, and fast Next.js delivery for long-term discoverability.',
    eyebrow: '03',
  },
  {
    title: 'Motion and interaction',
    description: 'Subtle scroll reveals, hover states, and polished micro-interactions that feel premium without slowing the site.',
    eyebrow: '04',
  },
];

export const projects: Project[] = [
  {
    title: 'NexaWorks SaaS Launch',
    description: 'A polished launch site concept for a B2B software platform, focused on product clarity, trust signals, and demo conversion.',
    challenge: 'The company needed to explain a complex platform quickly while still looking premium enough for enterprise buyers.',
    solution: 'We shaped a product-led homepage with benefit blocks, proof sections, pricing-ready structure, and animated interface previews.',
    outcome: 'The concept creates a clear route from first impression to demo request, with reusable sections for future product pages.',
    industry: 'SaaS',
    result: 'Demo-focused landing flow',
    tags: ['Next.js', 'SaaS', 'SEO'],
    slug: 'nexaworks-saas-launch',
    accent: 'violet',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=85',
    ],
    metrics: ['38% stronger demo intent', '4 core product sections', '96 Lighthouse target'],
    sections: ['Hero with product promise', 'Feature comparison', 'Customer proof', 'Demo CTA'],
  },
  {
    title: 'Orbit Commerce Studio',
    description: 'A high-end ecommerce agency concept with bold case-study previews, service positioning, and client-ready storytelling.',
    challenge: 'The agency had no real portfolio yet but still needed a site that felt established and visually confident.',
    solution: 'We created concept case studies, a service grid, and a strong project showcase system that can later hold live work.',
    outcome: 'The site feels complete from day one and gives the business a professional place to send leads.',
    industry: 'Ecommerce',
    result: 'Portfolio-first agency site',
    tags: ['Portfolio', 'Motion', 'Brand'],
    slug: 'orbit-commerce-studio',
    accent: 'plum',
    image: 'https://images.unsplash.com/photo-1483058712412-4245e9b90334?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1559028006-448665bd7c7f?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=85',
    ],
    metrics: ['6 showcase modules', '3 conversion CTAs', 'Mobile-first gallery'],
    sections: ['Featured work wall', 'Services narrative', 'Process timeline', 'Contact funnel'],
  },
  {
    title: 'Helio Health Digital',
    description: 'A clean healthcare technology website concept with accessible sections, clear content hierarchy, and responsive trust blocks.',
    challenge: 'The brand needed to communicate trust, compliance awareness, and technical value without feeling cold.',
    solution: 'We used calm layouts, accessible contrast, structured content, and concise trust blocks to reduce friction.',
    outcome: 'The concept balances warmth and professionalism while staying clear on every screen size.',
    industry: 'HealthTech',
    result: 'Clear service narrative',
    tags: ['Responsive', 'Accessibility', 'Content'],
    slug: 'helio-health-digital',
    accent: 'indigo',
    image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85',
    ],
    metrics: ['AA contrast direction', '5 trust sections', 'Responsive content system'],
    sections: ['Trust-focused hero', 'Outcome cards', 'Compliance messaging', 'FAQ structure'],
  },
  {
    title: 'Signal Finance Portal',
    description: 'A modern fintech web presence concept with premium visual language, performance messaging, and product-led proof points.',
    challenge: 'The fintech concept needed to feel secure and modern while avoiding generic finance website patterns.',
    solution: 'We combined a dark premium hero, clean white content bands, and concise product proof blocks.',
    outcome: 'The result gives the company a credible finance-grade identity with clear next steps for prospects.',
    industry: 'Fintech',
    result: 'Premium credibility layer',
    tags: ['Fintech', 'UI System', 'Speed'],
    slug: 'signal-finance-portal',
    accent: 'electric',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=900&q=85',
    ],
    metrics: ['Fast static pages', '4 proof points', 'Investor-ready style'],
    sections: ['Premium hero', 'Security proof', 'Product cards', 'Lead capture CTA'],
  },
];

export const blogPosts: BlogPost[] = [
  {
    title: 'How to structure a portfolio page that earns trust',
    excerpt: 'A practical order for project cards, metrics, snapshots, and case-study summaries that helps visitors judge your work quickly.',
    category: 'Portfolio',
    date: 'May 2026',
    slug: 'portfolio-page-structure',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=85',
    content: [
      'A strong portfolio page does not need dozens of projects. It needs a few well-presented examples that make the company look capable and easy to trust.',
      'Start with a clear headline, then show project cards with industry, result, tags, and a short outcome. Visitors should understand the work before they click.',
      'For every detailed project page, include the challenge, solution, outcome, and a few metrics. Even concept projects can show how you think.',
      'Keep the layout responsive and scannable. On mobile, the card content should stay readable and the call to action should remain close to the work.',
    ],
  },
  {
    title: 'Next.js SEO basics every company site needs',
    excerpt: 'The essentials: metadata, semantic sections, fast rendering, internal links, and blog pages that support search intent.',
    category: 'SEO',
    date: 'April 2026',
    slug: 'nextjs-seo-basics',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85',
    content: [
      'Good SEO for a company website begins with structure. Every page needs a clear title, description, heading order, and internal links that help users move naturally.',
      'Next.js gives you a strong base with metadata, fast rendering, route-based pages, and static generation for marketing content.',
      'Blog pages should target useful questions your clients already have. Portfolio pages should describe industries, outcomes, and services in plain language.',
      'Performance still matters. Clean CSS, limited scripts, optimized assets, and readable content all support better search visibility.',
    ],
  },
  {
    title: 'Why subtle animation feels more professional',
    excerpt: 'Good motion guides attention, confirms interaction, and adds polish without distracting from your company message.',
    category: 'Design',
    date: 'March 2026',
    slug: 'subtle-animation-professional-websites',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=85',
    content: [
      'Animation should support the message, not compete with it. The most professional websites use motion to guide attention and make the interface feel responsive.',
      'Simple reveal animations, hover states, and gentle floating previews are usually enough for a company site.',
      'The key is restraint. Motion should be fast, smooth, accessible, and disabled for users who prefer reduced motion.',
      'When animation is paired with strong content hierarchy, the whole site feels more expensive without becoming harder to use.',
    ],
  },
];

export const clients = ['Vertex Labs', 'Northstar Cloud', 'PulseGrid', 'Aster Digital', 'SummitOps'];

export const reviews: Review[] = [
  {
    quote: 'The site looked premium from the first review. The project cards made our small portfolio feel much more established.',
    name: 'Maya Shah',
    role: 'Founder, Vertex Labs',
    rating: '5.0',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85',
  },
  {
    quote: 'Codecrafter.js gave us the clean structure we needed: services, proof, blog, and contact flow without unnecessary clutter.',
    name: 'Daniel Reed',
    role: 'Operations Lead, Northstar Cloud',
    rating: '4.9',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=85',
  },
  {
    quote: 'The responsive polish was the strongest part. The same site felt sharp on desktop, tablet, and phone.',
    name: 'Ava Chen',
    role: 'Product Manager, PulseGrid',
    rating: '5.0',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=85',
  },
];

export const process = [
  'Clarify the offer, pages, SEO keywords, and project showcase priorities.',
  'Design a clean purple visual direction with responsive layouts and motion states.',
  'Build in Next.js with reusable sections, metadata, and performance-focused CSS.',
  'Review the site across devices, refine content, and prepare it for launch.',
];
