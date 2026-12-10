import { homeFeatures, homeStats, siteInfo } from '../data/mockData'

export type PageId = 'home' | 'about' | 'contact'

interface HomePageProps {
  onNavigate: (page: PageId) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="page">
      <section className="hero-section">
        <span className="eyebrow">Welcome to {siteInfo.name}</span>
        <h1>{siteInfo.tagline}</h1>
        <p className="lead">{siteInfo.description}</p>
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('contact')}
          >
            Get in Touch
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('about')}
          >
            About Us
          </button>
        </div>
      </section>

      <section className="stats-grid" aria-label="Company highlights">
        {homeStats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </section>

      <section className="section">
        <div className="section-header">
          <h2>What We Do</h2>
          <p>Simple, dependable capabilities tailored to modern web teams.</p>
        </div>
        <div className="card-grid three-col">
          {homeFeatures.map((feature) => (
            <article key={feature.id} className="card">
              <span className="card-badge">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
