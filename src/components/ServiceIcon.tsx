import type { ServiceItem } from '../data/naiData'

interface ServiceIconProps {
  type: ServiceItem['icon']
}

export function ServiceIcon({ type }: ServiceIconProps) {
  switch (type) {
    case 'chilled-water':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2v20M4.93 7l14.14 10M19.07 7L4.93 17" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )
    case 'chiller':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <circle cx="9" cy="11" r="3" />
          <path d="M15 8h3M15 11h3M15 14h3M7 18v2M17 18v2" />
        </svg>
      )
    case 'ductwork':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 8h11a4 4 0 0 1 4 4v6" />
          <path d="M3 13h9a1 1 0 0 1 1 1v4" />
          <path d="M12 18h9" />
          <path d="M6 5l2 3-2 3" />
        </svg>
      )
    case 'split-ac':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="5" width="20" height="8" rx="2" />
          <path d="M6 13h12M7 17c0 1.5-1 2.5-1 2.5M12 17c0 1.5 0 2.5 0 2.5M17 17c0 1.5 1 2.5 1 2.5" />
        </svg>
      )
    case 'vrf':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="8.5" y="14" width="7" height="7" rx="1.5" />
          <path d="M6.5 10v2.5h11V10M12 12.5V14" />
        </svg>
      )
    case 'ventilation':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 8h13a3 3 0 1 0-3-3" />
          <path d="M3 12h16a3 3 0 1 1-3 3" />
          <path d="M3 16h9a2 2 0 1 1-2 2" />
        </svg>
      )
    case 'datacenter':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="3" width="16" height="6" rx="1.5" />
          <rect x="4" y="10" width="16" height="6" rx="1.5" />
          <path d="M8 6h.01M8 13h.01M12 6h4M12 13h4M6 19h12" />
        </svg>
      )
    case 'commissioning':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      )
  }
}
