import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'

export function useScrollProgress(
  progressRef: RefObject<HTMLElement | null>,
  heroRef: RefObject<HTMLElement | null>,
) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    let rafId = 0

    const update = () => {
      const scrollY = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0

      setIsScrolled((prev) => {
        const next = scrollY > 24
        return prev === next ? prev : next
      })

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${pct})`
      }

      if (heroRef.current && scrollY <= window.innerHeight * 1.2) {
        heroRef.current.style.setProperty('--hero-y', `${scrollY}px`)
      }

      rafId = 0
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [progressRef, heroRef])

  return { isScrolled }
}

export function useActiveSection(sectionIds: readonly string[]) {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}

export function useReveal<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.14,
) {
  const ref = useRef<T | null>(null)
  const [isVisible, setIsVisible] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  useEffect(() => {
    if (isVisible) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [isVisible, threshold])

  return { ref, isVisible }
}

export function useScrollStep(
  sectionRef: RefObject<HTMLElement | null>,
  totalSteps: number,
) {
  const [stepFloat, setStepFloat] = useState(0)

  useEffect(() => {
    let rafId = 0

    const updateStep = () => {
      const el = sectionRef.current
      if (el) {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const scrollable = el.offsetHeight - window.innerHeight
          if (scrollable > 80) {
            const raw = -rect.top / scrollable
            const clamped = Math.min(1, Math.max(0, raw))
            const next = clamped * (totalSteps - 1)
            setStepFloat((prev) => (Math.abs(prev - next) < 0.002 ? prev : next))
          }
        }
      }
      rafId = 0
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateStep)
      }
    }

    updateStep()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [sectionRef, totalSteps])

  const selectStep = useCallback(
    (index: number) => {
      setStepFloat(index)
      const el = sectionRef.current
      if (!el) return
      const scrollable = el.offsetHeight - window.innerHeight
      if (scrollable > 80) {
        const elTop = el.getBoundingClientRect().top + window.scrollY
        const targetY =
          elTop + (index / Math.max(1, totalSteps - 1)) * scrollable
        window.scrollTo({ top: targetY, behavior: 'smooth' })
      }
    },
    [sectionRef, totalSteps],
  )

  const activeStep = Math.min(totalSteps - 1, Math.round(stepFloat))

  return { activeStep, stepFloat, selectStep }
}

export function useInViewport(ref: RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting)
        }
      },
      { threshold: 0.05 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return inView
}

export function useScrollRange(sectionRef: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let rafId = 0

    const update = () => {
      const el = sectionRef.current
      if (el) {
        const scrollable = el.offsetHeight - window.innerHeight
        if (scrollable > 80) {
          const rect = el.getBoundingClientRect()
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            const raw = -rect.top / scrollable
            const clamped = Math.min(1, Math.max(0, raw))
            setProgress((prev) => (Math.abs(prev - clamped) < 0.003 ? prev : clamped))
          }
        } else {
          setProgress(1)
        }
      }
      rafId = 0
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [sectionRef])

  return progress
}
