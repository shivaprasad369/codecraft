export type Service = {
  title: string;
  description: string;
  eyebrow: string;
  slug: string;
  image: string;
  accent: string;
  deliverables: string[];
  stack: string[];
  outcomes: string[];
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

export type Capability = {
  title: string;
  description: string;
  signal: string;
};

export const images = {
  hero: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
  studio: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85',
  code: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
  contact: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85',
  footer: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85',
  automation: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=85',
  marketing: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
  cloud: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=85',
};

export const hero = {
  eyebrow: 'App, web, cloud, marketing, and AI automation',
  title: 'Codecrafter.js builds modern digital systems that work harder.',
  description:
    'We design and develop websites, apps, digital growth engines, cloud operations, Claude/OpenAI assistants, and AI workflows that remove repetitive work from your team.',
  cta: 'Start a project',
};

export const services: Service[] = [
  {
    title: 'Web development',
    description: 'High-performance company sites, landing pages, dashboards, blogs, and SEO-ready web platforms built with modern stacks.',
    eyebrow: '01',
    slug: 'web-development',
    image: images.code,
    accent: 'Interface systems',
    deliverables: ['Company websites', 'Landing pages', 'Dashboards', 'SEO blog systems'],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Analytics'],
    outcomes: ['Fast launch pages', 'Clear conversion paths', 'Search-ready architecture'],
  },
  {
    title: 'App development',
    description: 'Mobile and web apps with product strategy, clean UX, scalable architecture, and launch-ready user flows.',
    eyebrow: '02',
    slug: 'app-development',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=85',
    accent: 'Product builds',
    deliverables: ['MVP planning', 'Mobile app UI', 'Web app flows', 'Admin panels'],
    stack: ['React', 'React Native', 'Node.js', 'APIs', 'Cloud'],
    outcomes: ['Shippable MVPs', 'Cleaner user journeys', 'Scalable app foundations'],
  },
  {
    title: 'Digital marketing',
    description: 'SEO, conversion pages, content systems, campaign funnels, analytics, and growth assets that turn traffic into leads.',
    eyebrow: '03',
    slug: 'digital-marketing',
    image: images.marketing,
    accent: 'Growth engine',
    deliverables: ['SEO plans', 'Campaign pages', 'Content systems', 'Analytics dashboards'],
    stack: ['SEO', 'GA4', 'Search Console', 'CRM', 'A/B testing'],
    outcomes: ['Better qualified leads', 'Measurable campaigns', 'Reusable content engine'],
  },
  {
    title: 'Cloud management',
    description: 'Cloud setup, hosting, deployment pipelines, monitoring, backups, and operational support for reliable digital products.',
    eyebrow: '04',
    slug: 'cloud-management',
    image: images.cloud,
    accent: 'Managed operations',
    deliverables: ['Cloud setup', 'Monitoring', 'Backups', 'Performance tuning'],
    stack: ['Vercel', 'AWS', 'Docker', 'CI/CD', 'Logging'],
    outcomes: ['Stable deployments', 'Faster recovery', 'Clear operational visibility'],
  },
  {
    title: 'AI automation',
    description: 'Automated workflows for CRM, support, reporting, lead handling, content operations, and repetitive internal tasks.',
    eyebrow: '05',
    slug: 'ai-automation',
    image: images.automation,
    accent: 'Workflow leverage',
    deliverables: ['Lead routing', 'Support flows', 'Report generation', 'Content operations'],
    stack: ['OpenAI', 'Claude', 'n8n', 'Zapier', 'CRM APIs'],
    outcomes: ['Less manual work', 'Faster response time', 'Consistent handoffs'],
  },
  {
    title: 'AI workflow assistants',
    description: 'Claude and OpenAI assistants for teams: research, support, document handling, internal knowledge, and task execution.',
    eyebrow: '06',
    slug: 'ai-workflow-assistants',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85',
    accent: 'AI assistance',
    deliverables: ['Claude assistants', 'OpenAI assistants', 'Knowledge workflows', 'Task agents'],
    stack: ['Claude', 'OpenAI', 'Vector search', 'APIs', 'Internal tools'],
    outcomes: ['Faster research', 'Cleaner support replies', 'Reusable team knowledge'],
  },
  {
    title: 'Custom development',
    description: 'Full-stack engineering for SaaS, internal tools, APIs, integrations, admin panels, and business-specific software.',
    eyebrow: '07',
    slug: 'custom-development',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85',
    accent: 'Full-stack systems',
    deliverables: ['APIs', 'Internal tools', 'Integrations', 'Admin dashboards'],
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'REST', 'GraphQL'],
    outcomes: ['Custom workflows', 'Reliable integrations', 'Business-specific software'],
  },
  {
    title: 'Python development',
    description: 'Python backends, scripts, data pipelines, automation jobs, AI services, and internal tools built for real business operations.',
    eyebrow: '08',
    slug: 'python-development',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=85',
    accent: 'Automation code',
    deliverables: ['Python APIs', 'Data pipelines', 'Automation scripts', 'AI service backends'],
    stack: ['Python', 'FastAPI', 'Pandas', 'PostgreSQL', 'Celery'],
    outcomes: ['Cleaner operations', 'Reliable data flows', 'Production AI services'],
  },
  {
    title: 'RAG systems',
    description: 'Retrieval-augmented generation systems that connect company knowledge to AI assistants with search, citations, and controlled answers.',
    eyebrow: '09',
    slug: 'rag-systems',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85',
    accent: 'Knowledge intelligence',
    deliverables: ['Document ingestion', 'Vector search', 'Answer workflows', 'Admin review tools'],
    stack: ['OpenAI', 'Claude', 'Embeddings', 'Vector DB', 'PostgreSQL'],
    outcomes: ['Trusted AI answers', 'Searchable company knowledge', 'Reduced support load'],
  },
  {
    title: 'Deployment',
    description: 'Production deployment, CI/CD, environment setup, domain configuration, monitoring, and release workflows for modern apps.',
    eyebrow: '10',
    slug: 'deployment',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85',
    accent: 'Launch operations',
    deliverables: ['Production releases', 'CI/CD pipelines', 'Domain setup', 'Monitoring'],
    stack: ['Vercel', 'Docker', 'GitHub Actions', 'AWS', 'Cloudflare'],
    outcomes: ['Confident launches', 'Repeatable releases', 'Fewer production surprises'],
  },
];

export const capabilities: Capability[] = [
  {
    title: 'Build the product',
    description: 'Websites, apps, SaaS interfaces, portals, dashboards, and custom platforms.',
    signal: 'Design + code',
  },
  {
    title: 'Grow the audience',
    description: 'SEO pages, campaign funnels, content engines, analytics, and lead generation.',
    signal: 'Marketing engine',
  },
  {
    title: 'Automate the work',
    description: 'AI assistants, Claude/OpenAI workflows, CRM automation, support flows, and reporting systems.',
    signal: 'AI operations',
  },
  {
    title: 'Run the stack',
    description: 'Cloud hosting, deployment, monitoring, maintenance, integrations, and security-minded operations.',
    signal: 'Cloud control',
  },
];

export const workflowSteps = [
  'Capture leads from website, ads, forms, chat, and email.',
  'Route requests into CRM, Slack, Notion, Sheets, or your internal tools.',
  'Use Claude/OpenAI assistants to summarize, qualify, draft, and recommend next actions.',
  'Send clean outputs to your team with alerts, dashboards, and follow-up automations.',
];

export const stackItems = ['Next.js', 'React', 'Node.js', 'Cloud', 'OpenAI', 'Claude', 'CRM', 'SEO', 'Analytics', 'Automation'];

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
    title: 'SEO basics every modern digital system needs',
    excerpt: 'The essentials: metadata, semantic sections, fast rendering, internal links, content strategy, and analytics feedback loops.',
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
  'Map the business goal, users, services, automations, cloud needs, and launch priority.',
  'Design a modern visual system with project showcases, service flows, and conversion paths.',
  'Build the app, website, automations, integrations, and cloud setup in focused delivery cycles.',
  'Launch, measure, refine, and keep the system improving with support and optimization.',
];
