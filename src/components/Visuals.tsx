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

        <div className="hero-telemetry-row">
          <div className="telemetry-pill">
            <span className="pulse-dot" />
            <span>Chilled Water · VRF · GI Ducts</span>
          </div>
          <div className="telemetry-pill telemetry-pill--muted">
            <span>UAE · Survey to Handover</span>
          </div>
        </div>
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
    <div className={`sector-media${photo ? ' has-photo' : ''}`} aria-hidden="true">
      {photo ? (
        <>
          <img src={encodeURI(photo)} alt="" className="sector-photo" loading="lazy" />
          <div className="sector-photo-overlay" />
        </>
      ) : (
        <div className="sector-media-grid" />
      )}
      {id === 'high-rise' && !photo && (
        <svg viewBox="0 0 220 140" fill="none" className="sector-svg">
          <rect x="44" y="24" width="52" height="102" rx="4" stroke="#000" strokeOpacity="0.22" strokeWidth="1.75" fill="#fff" />
          <rect x="108" y="44" width="68" height="82" rx="4" stroke="#00BF63" strokeWidth="1.75" fill="#fff" />
          <path d="M56 40 H84 M56 56 H84 M56 72 H84 M56 88 H84 M56 104 H84" stroke="#000" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
          <path d="M122 60 H162 M122 76 H162 M122 92 H162 M122 108 H162" stroke="#00BF63" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 126 H196" stroke="#000" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      {id === 'villas' && (
        <svg viewBox="0 0 220 140" fill="none" className="sector-svg">
          <path d="M36 68 L110 26 L184 68" stroke="#00BF63" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="50" y="64" width="120" height="58" rx="4" fill="#fff" stroke="#000" strokeOpacity="0.22" strokeWidth="1.75" />
          <rect x="70" y="80" width="32" height="24" rx="2" stroke="#00BF63" strokeWidth="1.5" />
          <rect x="118" y="80" width="32" height="42" rx="2" stroke="#000" strokeOpacity="0.22" strokeWidth="1.5" />
          <path d="M24 122 H196" stroke="#000" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      {!photo && id === 'data-centers' && (
        <svg viewBox="0 0 220 140" fill="none" className="sector-svg">
          <rect x="44" y="26" width="56" height="92" rx="6" fill="#fff" stroke="#000" strokeOpacity="0.22" strokeWidth="1.75" />
          <rect x="120" y="26" width="56" height="92" rx="6" fill="#fff" stroke="#00BF63" strokeWidth="1.75" />
          <circle cx="58" cy="44" r="3" fill="#00BF63" />
          <circle cx="58" cy="64" r="3" fill="#00BF63" />
          <circle cx="58" cy="84" r="3" fill="#00BF63" />
          <path d="M68 44 H88 M68 64 H88 M68 84 H88" stroke="#000" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
          <path d="M134 44 H162 M134 64 H162 M134 84 H162" stroke="#00BF63" strokeWidth="2" strokeLinecap="round" />
          <path d="M100 72 H120" stroke="#00BF63" strokeWidth="2" strokeDasharray="3 3" />
        </svg>
      )}
      {!photo && id === 'commercial' && (
        <svg viewBox="0 0 220 140" fill="none" className="sector-svg">
          <rect x="34" y="42" width="152" height="80" rx="6" fill="#fff" stroke="#000" strokeOpacity="0.22" strokeWidth="1.75" />
          <path d="M34 64 H186" stroke="#00BF63" strokeWidth="1.75" />
          <rect x="52" y="78" width="32" height="28" rx="3" stroke="#000" strokeOpacity="0.2" strokeWidth="1.5" />
          <rect x="94" y="78" width="32" height="28" rx="3" stroke="#00BF63" strokeWidth="1.5" />
          <rect x="136" y="78" width="32" height="28" rx="3" stroke="#000" strokeOpacity="0.2" strokeWidth="1.5" />
          <path d="M22 122 H198" stroke="#000" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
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
