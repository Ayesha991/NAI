import { useEffect, useRef, useState, type FormEvent } from 'react'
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
import { arabicContent } from './data/naiDataAr'
import {
  useActiveSection,
  useInViewport,
  useScrollProgress,
  useScrollRange,
  useScrollStep,
} from './hooks/useScrollEffects'
import './App.css'

const SECTION_IDS = navLinks.map((l) => l.id)

type Lang = 'en' | 'ar'

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en'
    return window.localStorage.getItem('nai-lang') === 'ar' ? 'ar' : 'en'
  })
  const isAr = lang === 'ar'

  useEffect(() => {
    document.documentElement.dir = isAr ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    window.localStorage.setItem('nai-lang', lang)
  }, [isAr, lang])

  const t = {
    role: isAr ? arabicContent.companyInfo.role : 'HVAC CONTRACTOR',
    eyebrow: isAr ? arabicContent.companyInfo.eyebrow : companyInfo.eyebrow,
    heroTitle: isAr ? arabicContent.companyInfo.heroTitle : companyInfo.heroTitle,
    heroSubtitle: isAr
      ? arabicContent.companyInfo.heroSubtitle
      : companyInfo.heroSubtitle,
    ctaPrimary: isAr ? arabicContent.companyInfo.ctaPrimary : 'Request a site survey',
    ctaSecondary: isAr ? arabicContent.companyInfo.ctaSecondary : 'Our services',
    navCta: isAr ? arabicContent.companyInfo.navCta : 'Contact',
    office: isAr ? arabicContent.companyInfo.office : companyInfo.office,
    licenseNote: isAr ? arabicContent.companyInfo.licenseNote : companyInfo.licenseNote,
    copyright: isAr ? arabicContent.companyInfo.copyright : companyInfo.copyright,
    navLinks: isAr ? arabicContent.navLinks : navLinks,
    trustHighlights: isAr ? arabicContent.trustHighlights : trustHighlights,
    services: isAr ? arabicContent.services : services,
    sectors: isAr ? arabicContent.sectors : sectors,
    processSteps: isAr ? arabicContent.processSteps : processSteps,
    selectedProjects: isAr ? arabicContent.selectedProjects : selectedProjects,
    fitOutTrades: isAr ? arabicContent.fitOutTrades : fitOutTrades,
    projectTypes: isAr ? arabicContent.projectTypes : projectTypes,
    sections: isAr
      ? arabicContent.sections
      : {
          servicesEyebrow: 'What we do',
          servicesTitle: 'HVAC services, from design to installation',
          sectorsEyebrow: 'Sectors',
          sectorsTitle: 'Built for the way each building works',
          processEyebrow: 'How we work',
          processTitle: 'One team from survey to handover',
          projectsEyebrow: 'Projects',
          projectsTitle: 'Selected work',
          fitOutEyebrow: 'Licensed Fit-Out',
          fitOutTitle: 'Also licensed for fit-out works',
          fitOutSubtitle: 'Supporting trades we can deliver alongside HVAC:',
          brandsTitle: 'Equipment brands we install',
        },
    contact: isAr
      ? arabicContent.contact
      : {
          title: 'Get a quote',
          lead: 'Tell us about your project and we will arrange a site survey.',
          mobileLabel: 'Mobile / WhatsApp',
          emailLabel: 'Email',
          officeLabel: 'Office',
          nameLabel: 'Name',
          namePlaceholder: 'Your full name',
          phoneLabel: 'Phone',
          phonePlaceholder: '+971 50 ...',
          typeLabel: 'Project type',
          messageLabel: 'Message',
          messagePlaceholder:
            'Location, building type, and scope (chilled water, VRF, ductwork)',
          submit: 'Send request',
          error: 'Please enter your name and phone number so we can reach you.',
          successTitle: 'Request received',
          successBodyPrefix: 'Thanks,',
          successBodyMid: 'We have your details and will call you on',
          successBodySuffix: 'to arrange the site survey.',
          sendAnother: 'Send another request',
        },
  }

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
    t.processSteps.length,
  )
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    projectType: projectTypes[0],
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  function scrollToSection(id: string) {
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormError(t.contact.error)
      return
    }
    setFormError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message.')
      }
      setSubmitted(true)
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to send message.')
    } finally {
      setSubmitting(false)
    }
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
              <span className="brand-role">{t.role}</span>
            </a>

            <nav aria-label="Primary navigation" className="nav-desktop">
              {t.navLinks.map((link) => (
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
              <button
                type="button"
                className="lang-toggle"
                onClick={() => setLang(isAr ? 'en' : 'ar')}
                aria-label={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
              >
                {isAr ? 'EN' : 'عربي'}
              </button>
              <a
                href="#contact"
                className="btn btn-primary btn-call"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('contact')
                }}
              >
                <span className="cta-dot" aria-hidden="true" />
                {t.navCta}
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
              {t.navLinks.map((link) => (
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
              <div className="mobile-lang-switch" role="group" aria-label="Language">
                <button
                  type="button"
                  className={`mobile-lang-option${!isAr ? ' is-active' : ''}`}
                  onClick={() => {
                    setLang('en')
                    setMobileMenuOpen(false)
                  }}
                >
                  English
                </button>
                <button
                  type="button"
                  className={`mobile-lang-option${isAr ? ' is-active' : ''}`}
                  onClick={() => {
                    setLang('ar')
                    setMobileMenuOpen(false)
                  }}
                >
                  العربية
                </button>
              </div>
              <a
                href="#contact"
                className="btn btn-primary mobile-call-btn"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('contact')
                }}
              >
                <span className="cta-dot" aria-hidden="true" />
                {t.navCta}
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
                <span className="eyebrow">{t.eyebrow}</span>
              </Reveal>
              <Reveal delay={110}>
                <h1>{t.heroTitle}</h1>
              </Reveal>
              <Reveal delay={180}>
                <p className="hero-lead">{t.heroSubtitle}</p>
              </Reveal>
              <Reveal delay={250}>
                <div className="hero-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-lg btn-arrow"
                    onClick={() => scrollToSection('contact')}
                  >
                    {t.ctaPrimary}
                    <span className="btn-arrow-icon" aria-hidden="true">
                      {isAr ? '←' : '→'}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-light btn-lg"
                    onClick={() => scrollToSection('services')}
                  >
                    {t.ctaSecondary}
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
            {t.trustHighlights.map((item, idx) => (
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
                  <span className="eyebrow">{t.sections.servicesEyebrow}</span>
                  <h2>{t.sections.servicesTitle}</h2>
                </div>
              </Reveal>

              <div className="services-grid">
                {t.services.map((service, idx) => {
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
                <span className="eyebrow">{t.sections.sectorsEyebrow}</span>
                <h2>{t.sections.sectorsTitle}</h2>
              </div>
            </Reveal>

            <div className="sectors-grid">
              {t.sectors.map((sector, idx) => (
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
                  <span className="eyebrow">{t.sections.processEyebrow}</span>
                  <h2>{t.sections.processTitle}</h2>
                </Reveal>

                <div
                  className="process-steps"
                  role="tablist"
                  aria-label="Project delivery steps"
                >
                  {t.processSteps.map((item, idx) => {
                    const isActive = idx === activeStep
                    const isRevealed = idx === 0 || stepFloat >= idx - 0.45
                    return (
                      <button
                        key={item.step}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        tabIndex={isRevealed ? 0 : -1}
                        className={`process-step${isActive ? ' is-active' : ''}${isRevealed ? ' is-revealed' : ' is-hidden-step'}`}
                        onClick={() => selectStep(idx)}
                      >
                        <span className="step-badge">{item.step}</span>
                        <span className="step-content">
                          <strong>{item.title}</strong>
                          <span>{item.description}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="process-right">
                <div className="process-photo-card">
                  {t.processSteps.map((step, idx) => {
                    const isEntered = idx <= activeStep
                    const isCovered = idx < activeStep
                    const translateY = isEntered ? 0 : 100
                    const scale = isCovered ? 0.96 : 1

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
                          loading="eager"
                          decoding="async"
                          className="process-photo-img"
                        />
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work / Projects */}
        <section id="projects" className="section section-light">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <span className="eyebrow">{t.sections.projectsEyebrow}</span>
                <h2>{t.sections.projectsTitle}</h2>
              </div>
            </Reveal>

            <div className="projects-grid">
              {t.selectedProjects.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 90} className="project-card-wrap">
                  <article className="project-card">
                    <ProjectGraphic
                      image={encodeURI(project.image)}
                      name={project.name}
                    />
                    <div className="project-body">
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
                    <span className="eyebrow">{t.sections.fitOutEyebrow}</span>
                    <h3>{t.sections.fitOutTitle}</h3>
                    <p className="fitout-subtitle">{t.sections.fitOutSubtitle}</p>
                  </div>
                </div>

                <div className="fitout-grid">
                  {t.fitOutTrades.map((trade, idx) => (
                    <div key={trade} className="fitout-item">
                      <span className="fitout-num">0{idx + 1}</span>
                      <span className="fitout-name">{trade}</span>
                      {idx < t.fitOutTrades.length - 1 && (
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
                <h3>{t.sections.brandsTitle}</h3>
                <div className="brands-marquee" dir="ltr" aria-label="Supported HVAC equipment brands">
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
              <h2>{t.contact.title}</h2>
              <p className="contact-lead">{t.contact.lead}</p>

              <div className="contact-details">
                <div className="contact-detail-item">
                  <span className="contact-label">{t.contact.mobileLabel}</span>
                  <a href={companyInfo.phoneHref} className="contact-value-link" dir="ltr">
                    {companyInfo.phone}
                  </a>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-label">{t.contact.emailLabel}</span>
                  <a href={companyInfo.emailHref} className="contact-value-link">
                    {companyInfo.email}
                  </a>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-label">{t.contact.officeLabel}</span>
                  <a
                    className="contact-value-text"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyInfo.office)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.office}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140} variant="scale-in">
              <div className="quote-card">
                {submitted ? (
                  <div className="quote-success" role="status">
                    <div className="success-badge">✓</div>
                    <h3>{t.contact.successTitle}</h3>
                    <p>
                      {t.contact.successBodyPrefix} <strong>{formData.name}</strong>.{' '}
                      {t.contact.successBodyMid}{' '}
                      <strong dir="ltr">{formData.phone}</strong>{' '}
                      {t.contact.successBodySuffix}
                    </p>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        setSubmitted(false)
                        setFormData({
                          name: '',
                          phone: '',
                          projectType: t.projectTypes[0],
                          message: '',
                        })
                      }}
                    >
                      {t.contact.sendAnother}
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
                      <label htmlFor="quote-name">{t.contact.nameLabel}</label>
                      <input
                        id="quote-name"
                        type="text"
                        placeholder={t.contact.namePlaceholder}
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="quote-phone">{t.contact.phoneLabel}</label>
                      <input
                        id="quote-phone"
                        type="tel"
                        dir="ltr"
                        placeholder={t.contact.phonePlaceholder}
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="quote-type">{t.contact.typeLabel}</label>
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
                        {t.projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="quote-message">{t.contact.messageLabel}</label>
                      <textarea
                        id="quote-message"
                        rows={4}
                        placeholder={t.contact.messagePlaceholder}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, message: e.target.value }))
                        }
                      />
                    </div>

                    <button type="submit" className="btn btn-primary btn-submit" disabled={submitting}>
                      {submitting ? 'Sending...' : t.contact.submit}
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
            <p>{t.copyright}</p>
            <p className="footer-license">{t.licenseNote}</p>
            <p className="footer-credit">
              Developed by{' '}
              <a
                href="https://www.linkedin.com/in/asaddiqa/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ayesha Saddiqa
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
