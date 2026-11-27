// All content is fictional placeholder copy — swap freely.

import { title } from "framer-motion/client"

export const studio = {
  name: 'Xeres',
  tagline: 'Imagine differently. Create exceptionally.',
  intro:
    'We build software, websites and AI-powered solutions that help businesses work smarter and grow their digital presence.',
  est: 2019,
  location: 'Harare, Zimbabwe',
  email: 'enquiries@xeres.co.zw',
}

export const clients = [
  'Tarema Solutions', 'Xeres Technologies', 'Praise Digital', 'EventIQ', 'Anchor', 'Deploya'
]

// Each project gets its own page at #/work/<slug>. Links with `href: null` render as "coming soon".
export const projects = [
  {
    slug: 'deploya',
    title: 'Deploya',
    tags: ['Platform', 'Developer tools'],
    year: 2025,
    hue: [28, 350],
    image: '/assets/images/deploya.png',
    tagline: 'Push to GitHub. Live in minutes. Pay in your own currency.',
    overview:
      'Deploya is a deployment platform built for African developers. Connect a GitHub repository and every push is built, deployed and served over HTTPS — with health-checked rollouts, one-click rollback and billing in local currency.',
    meta: { client: 'In-house product', role: 'Product, design & engineering', stack: ['TypeScript', 'Next.js', 'Node.js', 'AWS ECS', 'PostgreSQL', 'Redis'] },
    features: [
      { title: 'Git push to deploy', desc: 'Connect a repo once — every commit to your branch triggers an isolated build and deploy.' },
      { title: 'Zero-downtime rollouts', desc: 'New versions are health-checked before traffic moves, and roll back automatically if they fail.' },
      { title: 'One-click rollback', desc: 'Every deployment is kept, so restoring a previous version takes seconds.' },
      { title: 'Secure environment variables', desc: 'Secrets are encrypted at rest and injected at runtime — never stored in images or logs.' },
      { title: 'Live build logs', desc: 'Watch builds and deployments stream in real time from the dashboard.' },
      { title: 'Hosted in Africa', desc: 'Apps run in Cape Town for lower latency to users across the continent.' },
    ],
    links: [
      { label: 'Visit website', href: null },
      { label: 'Documentation', href: null },
    ],
    pricing: [
      { name: 'Hobby', price: 0, period: 'per month', desc: 'For side projects and learning.', features: ['1 service', 'Shared resources', 'Free subdomain + HTTPS', 'Community support'] },
      { name: 'Pro', price: 12, period: 'per month', featured: true, desc: 'For freelancers and production apps.', features: ['Up to 10 services', 'Dedicated resources', 'Rollbacks & deploy history', 'Email support'] },
      { name: 'Business', price: 49, period: 'per month', desc: 'For growing teams with heavier workloads.', features: ['Unlimited services', 'Higher CPU & memory', 'Audit logs', 'Priority support'] },
    ],
  },
  {
    slug: 'anchor',
    title: 'Anchor',
    tags: ['3D', 'Campaign'],
    year: 2024,
    hue: [160, 210],
    image: '/assets/images/anchor.png',
    tagline: 'An immersive 3D campaign site that turns visitors into customers.',
    overview:
      'Anchor is an interactive 3D campaign experience built to launch a brand with impact. Scroll-driven storytelling, real-time 3D and a fast, lightweight build combine to keep visitors engaged and drive them to convert.',
    meta: { client: 'Anchor', role: 'Creative direction, 3D & web development', stack: ['React', 'Three.js', 'GSAP', 'Vite'] },
    features: [
      { title: 'Real-time 3D', desc: 'Interactive WebGL scenes that respond to scroll and pointer movement.' },
      { title: 'Scroll storytelling', desc: 'A narrative that unfolds section by section as visitors scroll.' },
      { title: 'Performance first', desc: 'Lazy-loaded 3D and optimised assets keep load times low, even on mobile.' },
      { title: 'Campaign analytics', desc: 'Conversion tracking and engagement events wired in from day one.' },
    ],
    links: [
      { label: 'View live site', href: null },
      { label: 'Case study', href: null },
    ],
    pricing: [
      { name: 'Campaign Site', price: 1200, period: 'once-off', desc: 'A single-page interactive campaign.', features: ['Custom 3D hero scene', 'Scroll animations', 'Mobile optimised', 'Analytics setup'] },
      { name: 'Full Experience', price: 2500, period: 'once-off', featured: true, desc: 'A multi-section immersive brand experience.', features: ['Multiple 3D scenes', 'Custom interactions', 'CMS for content', '3 months support'] },
    ],
  },
  {
    slug: 'vr-spaces',
    title: 'Vr Spaces',
    tags: ['Product design', 'UX'],
    year: 2024,
    hue: [80, 40],
    image: '/assets/images/Vrspaces.png',
    tagline: 'Walk through any space before you visit it.',
    overview:
      'VR Spaces lets property developers, venues and retailers publish immersive virtual tours that work in the browser and in VR headsets. Buyers explore spaces remotely, saving time for everyone involved.',
    meta: { client: 'VR Spaces', role: 'Product design, UX & development', stack: ['React', 'Three.js', 'WebXR', 'Node.js'] },
    features: [
      { title: 'Browser & headset ready', desc: 'Tours run on phones, laptops and VR headsets — no app download needed.' },
      { title: 'Interactive hotspots', desc: 'Add notes, pricing, images and video to points inside a space.' },
      { title: 'Shareable links', desc: 'Send a tour by link or embed it on your own website.' },
      { title: 'Visitor insights', desc: 'See which rooms and hotspots attract the most attention.' },
    ],
    links: [
      { label: 'Try a demo tour', href: null },
      { label: 'Visit website', href: null },
    ],
    pricing: [
      { name: 'Single Tour', price: 150, period: 'per tour', desc: 'One space, captured and published.', features: ['Up to 10 scenes', 'Hotspots', 'Shareable link', '12 months hosting'] },
      { name: 'Studio', price: 79, period: 'per month', featured: true, desc: 'For agents and developers with many listings.', features: ['Unlimited tours', 'Custom branding', 'Website embeds', 'Visitor analytics'] },
    ],
  },
  {
    slug: 'taxsync',
    title: 'TaxSync',
    tags: ['Web development'],
    year: 2025,
    hue: [190, 260],
    image: '/assets/images/taxSync.png',
    tagline: 'Tax compliance that keeps itself up to date.',
    overview:
      'TaxSync helps small and medium businesses stay tax compliant without the paperwork. It syncs invoices and sales, calculates what is owed, and reminds you before every deadline — all from one clear dashboard.',
    meta: { client: 'TaxSync', role: 'Web app design & development', stack: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS'] },
    features: [
      { title: 'Automatic invoice sync', desc: 'Connect your sales and accounting tools so every transaction is captured.' },
      { title: 'Tax calculations', desc: 'VAT and other liabilities are calculated automatically as you trade.' },
      { title: 'Deadline reminders', desc: 'Email and WhatsApp alerts before every filing date.' },
      { title: 'Compliance reports', desc: 'Download clean, ready-to-submit reports in one click.' },
      { title: 'Accountant access', desc: 'Invite your accountant to review and file on your behalf.' },
    ],
    links: [
      { label: 'Visit website', href: null },
      { label: 'Book a demo', href: null },
    ],
    pricing: [
      { name: 'Starter', price: 15, period: 'per month', desc: 'For sole traders and small shops.', features: ['1 business', 'Invoice sync', 'Deadline reminders', 'Email support'] },
      { name: 'Business', price: 39, period: 'per month', featured: true, desc: 'For growing SMEs.', features: ['Up to 3 businesses', 'All integrations', 'Compliance reports', 'Accountant access'] },
      { name: 'Accountant', price: 99, period: 'per month', desc: 'For firms managing many clients.', features: ['Unlimited clients', 'Bulk reporting', 'Team seats', 'Priority support'] },
    ],
  },
  {
    slug: 'leasepro',
    title: 'LeasePro',
    tags: ['Brand identity', 'Web design'],
    year: 2026,
    hue: [255, 120],
    image: '/assets/images/leasePro.jpeg',
    tagline: 'Property and lease management, simplified.',
    overview:
      'LeasePro gives landlords and property managers one place to manage properties, tenants, leases and rent collection. Automated reminders and clear reporting mean fewer missed payments and less admin.',
    meta: { client: 'LeasePro', role: 'Brand identity, web design & development', stack: ['React', 'Node.js', 'PostgreSQL', 'Docker'] },
    features: [
      { title: 'Property & unit tracking', desc: 'Manage every property, unit and occupancy status in one dashboard.' },
      { title: 'Digital leases', desc: 'Create, store and renew lease agreements without paperwork.' },
      { title: 'Rent reminders', desc: 'Automatic reminders to tenants before and after rent is due.' },
      { title: 'Maintenance requests', desc: 'Tenants log issues online and you track them to completion.' },
      { title: 'Financial reports', desc: 'See income, arrears and occupancy at a glance.' },
    ],
    links: [
      { label: 'Visit website', href: null },
      { label: 'Book a demo', href: null },
    ],
    pricing: [
      { name: 'Landlord', price: 10, period: 'per month', desc: 'For individual landlords.', features: ['Up to 10 units', 'Digital leases', 'Rent reminders', 'Email support'] },
      { name: 'Manager', price: 35, period: 'per month', featured: true, desc: 'For property managers and agencies.', features: ['Up to 100 units', 'Maintenance tracking', 'Financial reports', 'Team access'] },
      { name: 'Enterprise', price: null, desc: 'For large portfolios with custom needs.', features: ['Unlimited units', 'Custom integrations', 'Dedicated onboarding', 'SLA support'] },
    ],
  },
]

export const services = [
  {
    title: 'Custom Software',
    blurb: 'Purpose-built software that solves real business problems, streamlines operations and grows with your company.',
    tags: ['Business Software', 'Web Applications', 'Desktop Applications', 'APIs & Integrations', 'Product Strategy', 'Ongoing Support'],
  },
  {
    title: 'Web & Mobile Apps',
    blurb: 'Reliable, easy-to-use applications for web, desktop and mobile—designed around the way your customers and team work.',
    tags: ['Web Apps', 'iOS & Android', 'Desktop Apps', 'UI / UX Design', 'Cross-Platform', 'Maintenance'],
  },
  {
    title: 'Websites & SEO',
    blurb: 'High-performing websites and search strategies that make your business easier to find, trust and choose online.',
    tags: ['Website Design', 'Web Development', 'Search Engine Optimization', 'Content Strategy', 'Analytics', 'Digital Marketing'],
  },
  {
    title: 'AI & Automation',
    blurb: 'Practical AI and automation solutions that reduce repetitive work, connect your tools and help your team do more.',
    tags: ['Workflow Automation', 'AI Integrations', 'Business Process Automation', 'Chatbots & Assistants', 'Data Workflows', 'System Integrations'],
  }
]

export const stats = [
  { value: 5, suffix: '+', label: 'Years of experience' },
  { value: 1, suffix: '+', label: 'Awards & mentions' },
  { value: 20, suffix: '+', label: 'Happy clients' },
]

export const toolbox = ['React', 'Next.js', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'Docker', 'AWS', 'GitHub Actions', 'OpenAI', 'Claude', 'LangChain', 'n8n', 'Zapier']

export const testimonials = [
  { quote: 'They turned a dry tax product into something people actually want to look at. Conversion went up 38%.', name: 'Rudo M.', role: 'CPO, TaxSync' },
  { quote: 'The motion system alone saved our team weeks every quarter. Rare mix of taste and engineering.', name: 'Daniel K.', role: 'Head of Brand, Deploya' },
  { quote: 'Fast, opinionated in the best way, and genuinely fun to work with.', name: 'Prosper S.', role: 'Founder, LeasePro' },
  { quote: 'Our site went from template to talking point. We still get compliments on the hero.', name: 'Lena V.', role: 'CMO, Anchor' },
]

export const awards = [
  { year: 2026, project: 'Aurora Pay', award: 'Site of the Day', org: 'Design Awards Co.' },
  { year: 2026, project: 'Flūxa Studio', award: 'Developer Award', org: 'Web Excellence' },
  { year: 2025, project: 'Northwind Media', award: 'Honorable Mention', org: 'Interactive Annual' },
  { year: 2025, project: 'Tidewater', award: 'Best 3D Experience', org: 'Motion Index' },
  { year: 2024, project: 'Kalahari Coffee', award: 'Site of the Month', org: 'CSS Showcase' },
]

// Packages — prices shown only where `price` is set; other categories are quote-based.
export const packages = [
  {
    id: 'web',
    label: 'Websites & SEO',
    intro: 'Fixed-price website and search packages. Every site is mobile-first, fast and built to be found.',
    tiers: [
      {
        name: 'Starter',
        price: 350,
        period: 'once-off',
        desc: 'A clean, professional online presence for small businesses and personal brands.',
        features: ['Up to 5 pages', 'Mobile-responsive design', 'Contact form & WhatsApp link', 'Basic on-page SEO', 'Google Business setup', '1 month support'],
      },
      {
        name: 'Business',
        price: 750,
        period: 'once-off',
        featured: true,
        desc: 'A conversion-focused website with content management and a stronger SEO foundation.',
        features: ['Up to 12 pages', 'Custom design & animations', 'CMS — edit your own content', 'Full on-page & technical SEO', 'Google Analytics & Search Console', '3 months support'],
      },
      {
        name: 'SEO Growth',
        price: 200,
        period: 'per month',
        desc: 'Ongoing search optimisation to grow traffic, rankings and enquiries month after month.',
        features: ['Keyword research & strategy', 'Monthly content optimisation', 'Technical SEO audits', 'Local SEO & listings', 'Backlink building', 'Monthly performance report'],
      },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile Apps',
    intro: 'Native-feel iOS and Android apps, scoped around your users and budget.',
    tiers: [
      {
        name: 'MVP App',
        desc: 'Launch a focused first version fast to validate your idea with real users.',
        features: ['Cross-platform (iOS & Android)', 'Core feature set', 'UI / UX design', 'User accounts & auth', 'App Store & Play Store launch'],
      },
      {
        name: 'Business App',
        featured: true,
        desc: 'A full-featured app connected to your systems, payments and customers.',
        features: ['Everything in MVP', 'Payments integration', 'Admin dashboard', 'Push notifications', 'API & backend development', 'Analytics'],
      },
      {
        name: 'App Care',
        desc: 'Keep your existing app secure, up to date and improving over time.',
        features: ['OS & dependency updates', 'Bug fixes & monitoring', 'Performance tuning', 'Small feature additions', 'Priority support'],
      },
    ],
  },
  {
    id: 'software',
    label: 'Custom Software',
    intro: 'Purpose-built systems that replace spreadsheets, manual work and off-the-shelf compromises.',
    tiers: [
      {
        name: 'Discovery',
        desc: 'Map your processes and requirements into a clear, costed technical plan.',
        features: ['Stakeholder workshops', 'Process mapping', 'Technical specification', 'Clickable prototype', 'Fixed build quote'],
      },
      {
        name: 'Build',
        featured: true,
        desc: 'Design, develop and deploy a web or desktop system tailored to your operations.',
        features: ['Custom web / desktop application', 'Role-based user access', 'Reporting & dashboards', 'Third-party integrations', 'Cloud deployment', 'Staff training'],
      },
      {
        name: 'Support & Scale',
        desc: 'Ongoing development, hosting and support as your business grows.',
        features: ['Hosting & backups', 'Security updates', 'New feature development', 'SLA-backed support'],
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    intro: 'Practical AI and automation that saves your team hours every week.',
    tiers: [
      {
        name: 'Automation Audit',
        desc: 'Identify the repetitive tasks costing you the most time — and how to automate them.',
        features: ['Workflow review', 'Tool & data assessment', 'Automation roadmap', 'ROI estimates'],
      },
      {
        name: 'AI Assistant',
        featured: true,
        desc: 'A custom chatbot or assistant trained on your business knowledge.',
        features: ['Website / WhatsApp chatbot', 'Trained on your documents', 'Lead capture & handoff', 'CRM integration', 'Usage analytics'],
      },
      {
        name: 'Workflow Automation',
        desc: 'Connect your tools and automate end-to-end business processes.',
        features: ['n8n / Zapier workflows', 'System & API integrations', 'Document & data processing', 'Automated reporting', 'Monitoring & support'],
      },
    ],
  },
]
