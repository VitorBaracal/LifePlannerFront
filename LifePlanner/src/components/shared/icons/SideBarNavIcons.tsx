/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Small inline SVG icons used by module sidebar nav items.
 */

const strokeProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function NavIconDashboard() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  )
}

export function NavIconList() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  )
}

export function NavIconFolder() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  )
}

export function NavIconCalendar() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

export function NavIconTag() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <path d="M20.59 13.41 11 3H4v7l9.59 9.59a2 2 0 0 0 2.82 0l4.18-4.18a2 2 0 0 0 0-2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  )
}

export function NavIconTarget() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1" />
    </svg>
  )
}

export function NavIconTemplate() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="9" y1="21" x2="9" y2="9" />
    </svg>
  )
}

export function NavIconWallet() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <path d="M3 7h15a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H3z" />
      <path d="M3 7V5a2 2 0 0 1 2-2h12" />
      <circle cx="17" cy="13.5" r="1" />
    </svg>
  )
}

export function NavIconTransfer() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <path d="M17 3v12" />
      <path d="M17 3l4 4" />
      <path d="M17 3l-4 4" />
      <path d="M7 21V9" />
      <path d="M7 21l4-4" />
      <path d="M7 21l-4-4" />
    </svg>
  )
}

export function NavIconCard() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  )
}

export function NavIconChart() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <line x1="4" y1="19" x2="20" y2="19" />
      <rect x="6" y="10" width="3" height="7" />
      <rect x="11" y="6" width="3" height="11" />
      <rect x="16" y="13" width="3" height="4" />
    </svg>
  )
}

export function NavIconPlane() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <path d="M10.5 19.5 17 12l-6.5-7.5" />
      <path d="M17 12H3" />
      <path d="m14 5 7 7-7 7" />
    </svg>
  )
}

export function NavIconBooking() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <path d="M8 7V3" />
      <path d="M16 7V3" />
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 11h18" />
    </svg>
  )
}

export function NavIconHotel() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <path d="M3 21V8l9-5 9 5v13" />
      <path d="M9 21v-6h6v6" />
    </svg>
  )
}

export function NavIconDoc() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </svg>
  )
}

export function NavIconPack() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <path d="M4 8h16v12H4z" />
      <path d="M8 8V6a4 4 0 0 1 8 0v2" />
    </svg>
  )
}

export function NavIconPreferences() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  )
}

export function NavIconTrash() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps}>
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  )
}
