export interface TrustHighlight {
  title: string
  subtitle: string
}

export interface ServiceItem {
  id: string
  title: string
  description: string
  icon: 'chilled-water' | 'chiller' | 'ductwork' | 'split-ac' | 'vrf' | 'ventilation' | 'datacenter' | 'commissioning'
}

export interface SectorItem {
  id: string
  title: string
  description: string
  tag: string
  metric: string
}

export interface ProcessStep {
  step: number
  title: string
  description: string
  detail: string
  deliverable: string
  image: string
}

export interface ProjectItem {
  id: string
  name: string
  location: string
  scope: string
  category: string
  image: string
}

export const companyInfo = {
  shortName: 'NAI',
  fullName: 'Nukhbat Al Itqan Technical Works',
  eyebrow: 'HVAC contractor · Licensed in Dubai',
  heroTitle: 'Air-conditioning installed right, for towers, villas and data centers.',
  heroSubtitle:
    'We supply, install and replace chilled-water systems, ductwork, VRF and ducted AC across the UAE, from first survey to handover.',
  phone: '+971 50 996 6893',
  phoneHref: 'tel:+971509966893',
  whatsappHref: 'https://wa.me/971509966893',
  email: 'n.alitqan2025@gmail.com',
  emailHref: 'mailto:n.alitqan2025@gmail.com',
  office:
    'Office M12-144, Mohammed Salem Buti Al Falasi Building, Hor Al Anz East, Dubai, UAE',
  licenseNote: 'Licensed by Dubai Economy and Tourism',
  copyright: '© 2026 Nukhbat Al Itqan Technical Works · Dubai, UAE',
}

export const navLinks = [
  { id: 'services', label: 'Services' },
  { id: 'sectors', label: 'Sectors' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export const trustHighlights: TrustHighlight[] = [
  {
    title: 'Dubai trade license',
    subtitle: 'Registered with Dubai Economy and Tourism',
  },
  {
    title: 'Install or replace',
    subtitle: 'New systems and full replacements',
  },
  {
    title: 'Supply to handover',
    subtitle: 'Testing and commissioning included',
  },
  {
    title: 'Chilled water & ductwork',
    subtitle: 'For towers and large projects',
  },
]

export const services: ServiceItem[] = [
  {
    id: 'chilled-water',
    title: 'Chilled-water systems',
    description:
      'Complete systems for high-rise towers and large projects: chillers, pumps, pipework, AHUs and FCUs.',
    icon: 'chilled-water',
  },
  {
    id: 'chiller-replacement',
    title: 'Chiller installation & replacement',
    description:
      'Supply, installation and full replacement of air- and water-cooled chillers, with valves and pipework.',
    icon: 'chiller',
  },
  {
    id: 'ductwork',
    title: 'Ductwork fabrication & installation',
    description:
      'GI duct fabrication and installation, insulation, dampers, grilles and diffusers for towers, villas and commercial buildings.',
    icon: 'ductwork',
  },
  {
    id: 'ducted-split',
    title: 'Ducted, package & split AC',
    description:
      'Concealed ducted units with full ductwork, package units and splits, balanced for even, quiet cooling.',
    icon: 'split-ac',
  },
  {
    id: 'vrf-vrv',
    title: 'VRF / VRV systems',
    description:
      'Design, supply and installation of VRF systems for villas, offices and mixed-use buildings.',
    icon: 'vrf',
  },
  {
    id: 'ventilation',
    title: 'Ventilation & air filtration',
    description:
      'Fresh-air units, exhaust fans and ventilation ductwork for healthy indoor air and code compliance.',
    icon: 'ventilation',
  },
  {
    id: 'data-center',
    title: 'Data center cooling',
    description:
      'Precision and close-control units with redundancy for server rooms and data halls.',
    icon: 'datacenter',
  },
  {
    id: 'commissioning',
    title: 'Testing & commissioning',
    description:
      'Pressure and duct leakage testing, air and water balancing, and start-up, with handover reports.',
    icon: 'commissioning',
  },
]

export const sectors: SectorItem[] = [
  {
    id: 'high-rise',
    title: 'High-rise towers',
    description:
      'Chilled-water systems with chillers, AHUs and FCUs, complete ductwork, riser work and floor-by-floor installation.',
    tag: 'Towers & Risers',
    metric: 'Chillers · AHUs · FCUs',
  },
  {
    id: 'villas',
    title: 'Villas',
    description:
      'Ducted AC with full ductwork, split and VRF systems sized room by room, with hidden ducts and pipework.',
    tag: 'Residential',
    metric: 'VRF · Concealed Ducted',
  },
  {
    id: 'data-centers',
    title: 'Data centers',
    description:
      'Precision cooling with redundancy for server rooms and data halls, where uptime comes first.',
    tag: 'Mission Critical',
    metric: 'N+1 · Close Control',
  },
  {
    id: 'commercial',
    title: 'Commercial and hotels',
    description:
      'Chilled-water and ductwork installation for offices, malls, schools, hotels and other large projects.',
    tag: 'Hospitality & Retail',
    metric: 'Full MEP & Airflow',
  },
]

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Site survey',
    description: 'We inspect the site and confirm the cooling load.',
    detail:
      'On-site thermal assessment, riser & plantroom inspection, and existing MEP verification before any equipment is specified.',
    deliverable: 'Cooling load & site survey report',
    image: '/images/site survey.jpg',
  },
  {
    step: 2,
    title: 'Design & selection',
    description: 'System layout and equipment chosen to fit the building.',
    detail:
      'Shop drawings, duct routing, chilled-water pipe sizing, and equipment selection matched to Dubai municipality and ASHRAE standards.',
    deliverable: 'Approved shop drawings & submittals',
    image: '/images/design.jpg',
  },
  {
    step: 3,
    title: 'Supply & install',
    description: 'Our technicians install to drawings and schedule.',
    detail:
      'Coordinated fabrication and site installation of chillers, VRF, GI ductwork, insulation, dampers, and controls by our in-house crew.',
    deliverable: 'Installed & pressure-tested systems',
    image: '/images/supply and installation.jpg',
  },
  {
    step: 4,
    title: 'Test & commission',
    description: 'Every system tested and balanced before handover.',
    detail:
      'Duct leakage testing, hydronic water & air balancing (TAB), start-up verification, and complete O&M handover documentation.',
    deliverable: 'TAB & commissioning handover file',
    image: '/images/testing.jpg',
  },
]

export const selectedProjects: ProjectItem[] = [
  {
    id: 'proj-1',
    name: 'Mixed-Use Commercial Tower',
    location: 'Dubai',
    scope: 'VRF installation',
    category: 'VRF / VRV',
    image: '/images/VRF air conditioning installation project.jpg',
  },
  {
    id: 'proj-2',
    name: 'Rooftop Plant Retrofit',
    location: 'Dubai',
    scope: 'Chiller replacement',
    category: 'Chilled Water',
    image: '/images/Industrial chiller installation project.jpg',
  },
  {
    id: 'proj-3',
    name: 'Commercial Ductwork & HVAC',
    location: 'UAE',
    scope: 'Ductwork fabrication & installation',
    category: 'Ductwork',
    image: '/images/Commercial HVAC ductwork installation.jpg',
  },
]

export const fitOutTrades: string[] = [
  'False ceilings & partitions',
  'Plumbing & sanitary',
  'Electromechanical works',
  'Floor & wall tiling',
  'Carpentry & wood flooring',
  'Plaster works',
  'Wallpaper fixing',
  'Engraving & ornamentation',
]

export const equipmentBrands: string[] = [
  'Daikin',
  'Carrier',
  'Mitsubishi Electric',
  'Trane',
  'York',
  'Midea',
  "O'General",
]

export const projectTypes: string[] = [
  'High-rise',
  'Villa',
  'Data center',
  'Commercial / Hotel',
  'Chiller replacement',
  'Fit-out & MEP',
]
