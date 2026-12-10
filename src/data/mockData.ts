export interface Feature {
  id: string
  title: string
  description: string
  icon: string
}

export interface Stat {
  label: string
  value: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  initials: string
}

export interface ValueItem {
  id: string
  title: string
  description: string
}

export const siteInfo = {
  name: 'Inspire',
  tagline: 'Thoughtful digital products built for everyday clarity.',
  description:
    'We design and engineer fast, accessible web experiences that help teams focus on what matters most.',
  email: 'hello@inspire-studio.example',
  phone: '+1 (555) 234-5678',
  address: '742 Evergreen Terrace, Suite 400, San Francisco, CA 94107',
  hours: 'Mon - Fri, 9:00 AM - 6:00 PM PST',
}

export const homeStats: Stat[] = [
  { label: 'Projects Delivered', value: '120+' },
  { label: 'Active Clients', value: '45' },
  { label: 'Team Members', value: '18' },
  { label: 'Uptime SLA', value: '99.9%' },
]

export const homeFeatures: Feature[] = [
  {
    id: 'design',
    title: 'Human-Centered Design',
    description:
      'Clean interfaces crafted around real user workflows, clear typography, and effortless navigation.',
    icon: '01',
  },
  {
    id: 'engineering',
    title: 'Reliable Engineering',
    description:
      'Modern TypeScript and React architectures built for speed, maintainability, and long-term scale.',
    icon: '02',
  },
  {
    id: 'support',
    title: 'Dedicated Partnership',
    description:
      'Transparent communication, iterative delivery, and ongoing support long after launch day.',
    icon: '03',
  },
]

export const aboutStory = {
  headline: 'Building tools that feel effortless to use.',
  paragraphs: [
    'Founded in 2021, Inspire started as a small group of designers and engineers who believed software should be calm, fast, and dependable.',
    'Today we partner with startups and growing organizations to turn complex ideas into straightforward products people genuinely enjoy using.',
  ],
}

export const companyValues: ValueItem[] = [
  {
    id: 'clarity',
    title: 'Clarity First',
    description:
      'We strip away unnecessary complexity so every screen has a clear purpose.',
  },
  {
    id: 'craft',
    title: 'Practical Craft',
    description:
      'Attention to detail in accessibility, responsiveness, and code quality.',
  },
  {
    id: 'trust',
    title: 'Open Collaboration',
    description:
      'Honest timelines, shared progress, and decisions grounded in real feedback.',
  },
]

export const teamMembers: TeamMember[] = [
  {
    id: 'maya',
    name: 'Maya Lin',
    role: 'Co-Founder & Design Lead',
    bio: 'Focuses on design systems, usability research, and product direction.',
    initials: 'ML',
  },
  {
    id: 'jordan',
    name: 'Jordan Rivera',
    role: 'Co-Founder & Principal Engineer',
    bio: 'Leads frontend architecture, performance optimization, and developer tooling.',
    initials: 'JR',
  },
  {
    id: 'sam',
    name: 'Samira Patel',
    role: 'Product Manager',
    bio: 'Coordinates roadmaps, client workshops, and sprint delivery.',
    initials: 'SP',
  },
  {
    id: 'alex',
    name: 'Alex Novak',
    role: 'Full-Stack Developer',
    bio: 'Builds APIs, integrations, and resilient cloud workflows.',
    initials: 'AN',
  },
]
