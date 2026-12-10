import { useRef, useState, type FormEvent } from 'react'
import { Reveal } from './components/Reveal'
import { ServiceIcon } from './components/ServiceIcon'
import { HeroVisual, ProjectGraphic, SectorGraphic } from './components/Visuals'
import {
  companyInfo,
  equipmentBrands,
  fitOutTrades,
  navLinks,
  processSteps,
  projectTypes,
  sectors,
  selectedProjects,
  services,
  trustHighlights,
} from './data/naiData'
import {
  useActiveSection,
  useInViewport,
  useScrollProgress,
  useScrollRange,
  useScrollStep,
} from './hooks/useScrollEffects'
import './App.css'

const SECTION_IDS = navLinks.map((l) => l.id)

export function App() {
  const progressRef = useRef<HTMLDivElement | null>(null)
  const heroRef = useRef<HTMLElement | null>(null)
  const servicesRef = useRef<HTMLElement | null>(null)
  const footerRef = useRef<HTMLElement | null>(null)
  const { isScrolled } = useScrollProgress(progressRef, heroRef)
  const servicesProgress = useScrollRange(servicesRef)
  const isFooterVisible = useInViewport(footerRef)
  const activeSection = useActiveSection(SECTION_IDS)
  const processRef = useRef<HTMLElement | null>(null)
  const { activeStep, stepFloat, selectStep } = useScrollStep(
    processRef,
    processSteps.length,
  )
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    projectType: projectTypes[0],
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState('')

  function scrollToSection(id: string) {
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormError('Please enter your name and phone number so we can reach you.')
      return
    }
    setFormError('')
    setSubmitted(true)
  }

  return (
    <div className="nai-app">
      {/* Scroll progress bar */}
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />

      {/* Floating Pill Navigation */}
      <header
        className={`site-header${isScrolled ? ' is-scrolled' : ''}${isFooterVisible ? ' is-hidden' : ''}`}
      >
        <div className="container">
          <div className="header-inner">
            <a
              href="#top"
              className="brand-logo"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
                setMobileMenuOpen(false)
              }}
              aria-label={companyInfo.fullName}
            >
              <img src="/NAI White.png" alt="NAI - Nukhbat Al Itqan Technical Works" />
              <span className="brand-divider" aria-hidden="true" />
              <span className="brand-role">HVAC CONTRACTOR</span>
            </a>

            <nav aria-label="Primary navigation" className="nav-desktop">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav-link${activeSection === link.id ? ' is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(link.id)
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="header-actions">
              <a
                href="#contact"
                className="btn btn-primary btn-call"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('contact')
                }}
              >
                <span className="cta-dot" aria-hidden="true" />
                Contact
              </a>
              <button
                type="button"
                className="menu-toggle"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          <div className={`mobile-drawer${mobileMenuOpen ? ' is-open' : ''}`}>
            <div className="mobile-drawer-inner">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="mobile-nav-link"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(link.id)
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="btn btn-primary mobile-call-btn"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('contact')
                }}
              >
                <span className="cta-dot" aria-hidden="true" />
                Contact
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section ref={heroRef} className="hero-section">
          <div className="hero-ambient-glow" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <Reveal delay={40}>
                <span className="eyebrow">{companyInfo.eyebrow}</span>
              </Reveal>
              <Reveal delay={110}>
                <h1>
                  48°C outside.{' '}
                  <span className="hero-highlight">Effortlessly cool</span>{' '}
                  inside.
                </h1>
              </Reveal>
              <Reveal delay={180}>
                <p className="hero-lead">{companyInfo.heroSubtitle}</p>
              </Reveal>
              <Reveal delay={250}>
                <div className="hero-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-lg btn-arrow"
                    onClick={() => scrollToSection('contact')}
                  >
                    Request a site survey
                    <span className="btn-arrow-icon" aria-hidden="true">→</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-light btn-lg"
                    onClick={() => scrollToSection('services')}
                  >
                    See what we install
                  </button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200} variant="scale-in" className="hero-visual-wrap">
              <HeroVisual />
            </Reveal>
          </div>
        </section>

        {/* Trust Highlights Strip */}
        <section className="trust-strip" aria-label="Company highlights">
          <div className="container trust-grid">
            {trustHighlights.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70} className="trust-item">
                <div className="trust-accent" />
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* What We Do / Services (Deck Unfold on Scroll) */}
        <section
          id="services"
          ref={servicesRef}
          className="section section-light services-section"
        >
          <div className="services-sticky">
            <div className="container">
              <Reveal>
                <div className="section-header">
                  <span className="eyebrow">What we do</span>
                  <h2>HVAC services, from design to installation</h2>
                </div>
              </Reveal>

              <div className="services-grid">
                {services.map((service, idx) => {
                  const col = idx % 3
                  const row = Math.floor(idx / 3)
                  const start = idx * 0.08
                  const rawT = Math.min(
                    1,
                    Math.max(0, (servicesProgress - start) / 0.36),
                  )
                  const eased = 1 - Math.pow(1 - rawT, 3)
                  const tx = -col * 105 * (1 - eased)
                  const ty = -row * 108 * (1 - eased)
                  const scale = idx === 0 ? 1 : 0.94 + 0.06 * eased
                  const rot =
                    idx === 0 ? 0 : (idx % 2 === 0 ? 2 : -2) * (1 - eased)
                  const opacity = idx === 0 ? 1 : rawT === 0 ? 0 : Math.min(1, rawT * 2.2)

                  return (
                    <div
                      key={service.id}
                      className="service-card-wrap"
                      style={{
                        zIndex: services.length - idx,
                        opacity,
                        transform: `translate3d(${tx}%, ${ty}%, 0) scale(${scale}) rotate(${rot}deg)`,
                      }}
                    >
                      <article className="service-card">
                        <div className="service-icon">
                          <ServiceIcon type={service.icon} />
                        </div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                      </article>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Sectors */}
        <section id="sectors" className="section section-light section-border-top">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <span className="eyebrow">Sectors</span>
                <h2>Built for the way each building works</h2>
              </div>
            </Reveal>

            <div className="sectors-grid">
              {sectors.map((sector, idx) => (
                <Reveal key={sector.id} delay={idx * 90} className="sector-card-wrap">
                  <article className="sector-card">
                    <SectorGraphic id={sector.id} />
                    <div className="sector-body">
                      <h3>{sector.title}</h3>
                      <p>{sector.description}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* How We Work (Dark Sticky Scroll Section) */}
        <section
          id="process"
          ref={processRef}
          className="section section-dark process-section"
        >
          <div className="process-sticky">
            <div className="container process-grid">
              <div className="process-left">
                <Reveal>
                  <span className="eyebrow">How we work</span>
                  <h2>One team from survey to handover</h2>
                </Reveal>

                <div
                  className="process-steps"
                  role="tablist"
                  aria-label="Project delivery steps"
                >
                  {processSteps.map((item, idx) => {
                    const isActive = idx === activeStep
                    return (
                      <Reveal key={item.step} delay={idx * 80}>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`process-step${isActive ? ' is-active' : ''}`}
                          onClick={() => selectStep(idx)}
                        >
                          <span className="step-badge">{item.step}</span>
                          <span className="step-content">
                            <strong>{item.title}</strong>
                            <span>{item.description}</span>
                          </span>
                        </button>
                      </Reveal>
                    )
                  })}
                </div>
              </div>

              <Reveal delay={160} variant="scale-in" className="process-right">
                <div className="process-photo-card">
                  {processSteps.map((step, idx) => {
                    const enterProgress =
                      idx === 0
                        ? 1
                        : Math.min(1, Math.max(0, stepFloat - (idx - 1)))
                    const coverProgress = Math.min(
                      1,
                      Math.max(0, stepFloat - idx),
                    )
                    const translateY = (1 - enterProgress) * 100
                    const scale = 1 - coverProgress * 0.04

                    return (
                      <div
                        key={step.step}
                        className="process-photo-layer"
                        style={{
                          zIndex: idx + 1,
                          transform: `translate3d(0, ${translateY}%, 0) scale(${scale})`,
                        }}
                      >
                        <img
                          src={encodeURI(step.image)}
                          alt={step.title}
                          className="process-photo-img"
                        />
                      </div>
                    )
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Selected Work / Projects */}
        <section id="projects" className="section section-light">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <span className="eyebrow">Projects</span>
                <h2>Selected work</h2>
              </div>
            </Reveal>

            <div className="projects-grid">
              {selectedProjects.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 90} className="project-card-wrap">
                  <article className="project-card">
                    <ProjectGraphic
                      category={project.category}
                      image={encodeURI(project.image)}
                      name={project.name}
                    />
                    <div className="project-body">
                      <h3>{project.name}</h3>
                      <p>
                        {project.location} · {project.scope}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Fit-out Trades Grid & Equipment Brands */}
            <Reveal delay={120}>
              <div className="fitout-panel">
                <div className="fitout-panel-head">
                  <div>
                    <span className="eyebrow">Licensed Fit-Out</span>
                    <h3>Also licensed for fit-out works</h3>
                    <p className="fitout-subtitle">
                      Supporting trades we can deliver alongside HVAC:
                    </p>
                  </div>
                </div>

                <div className="fitout-grid">
                  {fitOutTrades.map((trade, idx) => (
                    <div key={trade} className="fitout-item">
                      <span className="fitout-num">0{idx + 1}</span>
                      <span className="fitout-name">{trade}</span>
                      {idx < fitOutTrades.length - 1 && (
                        <span className="fitout-arrow" aria-hidden="true">
                          <svg viewBox="0 0 24 12" fill="none">
                            <path
                              d="M0 6H21M21 6L16.5 1.5M21 6L16.5 10.5"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="brands-block">
                <h3>Equipment brands we install</h3>
                <div className="brands-marquee" aria-label="Supported HVAC equipment brands">
                  <div className="brands-track">
                    {[...equipmentBrands, ...equipmentBrands].map((brand, i) => (
                      <span key={`${brand}-${i}`} className="brand-item">
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Get a Quote / Contact (Dark Section) */}
        <section id="contact" className="section section-dark contact-section">
          <div className="container contact-grid">
            <Reveal className="contact-info">
              <h2>Get a quote</h2>
              <p className="contact-lead">
                Tell us about your project and we will arrange a site survey.
              </p>

              <div className="contact-details">
                <div className="contact-detail-item">
                  <span className="contact-label">Mobile / WhatsApp</span>
                  <a href={companyInfo.phoneHref} className="contact-value-link">
                    {companyInfo.phone}
                  </a>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-label">Email</span>
                  <a href={companyInfo.emailHref} className="contact-value-link">
                    {companyInfo.email}
                  </a>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-label">Office</span>
                  <p className="contact-value-text">{companyInfo.office}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140} variant="scale-in">
              <div className="quote-card">
                {submitted ? (
                  <div className="quote-success" role="status">
                    <div className="success-badge">✓</div>
                    <h3>Request received</h3>
                    <p>
                      Thanks, <strong>{formData.name}</strong>. We have your details and
                      will call you on <strong>{formData.phone}</strong> to arrange the
                      site survey.
                    </p>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        setSubmitted(false)
                        setFormData({
                          name: '',
                          phone: '',
                          projectType: projectTypes[0],
                          message: '',
                        })
                      }}
                    >
                      Send another request
                    </button>
                  </div>
                ) : (
                  <form className="quote-form" onSubmit={handleSubmit} noValidate>
                    {formError && (
                      <div className="form-error" role="alert">
                        {formError}
                      </div>
                    )}

                    <div className="form-field">
                      <label htmlFor="quote-name">Name</label>
                      <input
                        id="quote-name"
                        type="text"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="quote-phone">Phone</label>
                      <input
                        id="quote-phone"
                        type="tel"
                        placeholder="+971 50 ..."
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="quote-type">Project type</label>
                      <select
                        id="quote-type"
                        value={formData.projectType}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            projectType: e.target.value,
                          }))
                        }
                      >
                        {projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="quote-message">Message</label>
                      <textarea
                        id="quote-message"
                        rows={4}
                        placeholder="Location, building type, and scope (chilled water, VRF, ductwork)"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, message: e.target.value }))
                        }
                      />
                    </div>

                    <button type="submit" className="btn btn-primary btn-submit">
                      Send request
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer with NAI White logo on #000000 */}
      <footer ref={footerRef} className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <img
              src="/NAI White.png"
              alt="NAI - Nukhbat Al Itqan Technical Works"
              className="footer-logo"
            />
          </div>

          <div className="footer-meta">
            <p>{companyInfo.copyright}</p>
            <p className="footer-license">{companyInfo.licenseNote}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
