import type { SectorItem } from '../data/naiData'

export function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-blueprint-card">
        <div className="blueprint-grid" />
        <svg
          className="hero-schematic"
          viewBox="0 0 420 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Chilled water & airflow schematic lines */}
          <path
            d="M40 75 H210 V145 H360"
            stroke="#00BF63"
            strokeWidth="2.5"
            strokeDasharray="8 6"
            className="flow-line"
          />
          <path
            d="M40 245 H170 V185 H360"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="flow-line-slow"
          />
          {/* Chiller unit */}
          <rect
            x="24"
            y="45"
            width="92"
            height="60"
            rx="10"
            fill="#0d1110"
            stroke="#00BF63"
            strokeWidth="1.5"
          />
          <circle cx="52" cy="75" r="14" stroke="#00BF63" strokeWidth="1.5" />
          <circle cx="88" cy="75" r="14" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          {/* AHU / Distribution node */}
          <rect
            x="164"
            y="132"
            width="92"
            height="68"
            rx="12"
            fill="#0d1110"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.5"
          />
          <path d="M182 156 H238 M182 168 H226 M182 180 H238" stroke="#00BF63" strokeWidth="2" strokeLinecap="round" />
          {/* Tower / Server zone */}
          <rect
            x="306"
            y="112"
            width="90"
            height="108"
            rx="12"
            fill="#0d1110"
            stroke="#00BF63"
            strokeWidth="1.5"
          />
          <path d="M324 138 H378 M324 156 H378 M324 174 H378 M324 192 H356" stroke="rgba(255,255,255,0.45)" strokeWidth="2" strokeLinecap="round" />
          {/* Sensor node */}
          <rect
            x="24"
            y="218"
            width="92"
            height="54"
            rx="10"
            fill="#0d1110"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.5"
          />
          <circle cx="48" cy="245" r="6" fill="#00BF63" />
          <path d="M64 245 H98" stroke="rgba(255,255,255,0.45)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  )
}

const SECTOR_PHOTOS: Record<SectorItem['id'], string> = {
  'high-rise': '/images/High-rise towers.jpg',
  villas: '/images/Villas.jpg',
  'data-centers': '/images/Data centers.jpg',
  commercial: '/images/commercial building.jpg',
}

export function SectorGraphic({ id }: { id: SectorItem['id'] }) {
  const photo = SECTOR_PHOTOS[id]

  return (
    <div className="sector-media has-photo" aria-hidden="true">
      <img src={encodeURI(photo)} alt="" className="sector-photo" loading="lazy" />
      <div className="sector-photo-overlay" />
    </div>
  )
}

export function ProjectGraphic({
  category,
  image,
  name,
}: {
  category: string
  image: string
  name: string
}) {
  return (
    <div className="project-media">
      <img src={image} alt={name} className="project-photo" loading="lazy" />
      <div className="project-photo-overlay" aria-hidden="true" />
      <span className="project-category-pill">{category}</span>
    </div>
  )
}
