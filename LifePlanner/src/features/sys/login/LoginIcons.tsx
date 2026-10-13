/**
 * Created at: 25/08/2026
 * Author: Cauã Tobias
 * Module: Sys
 * Description: Small inline SVG glyphs used by the login screen (visual panel cards and password toggle).
 */

export function WalletIcon() {
  return (
    <svg viewBox="0 0 24 24" className="login-icon" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="6" width="20" height="14" rx="3" />
      <path d="M2 10h20" />
      <circle cx="17" cy="14" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function ChecklistIcon() {
  return (
    <svg viewBox="0 0 24 24" className="login-icon" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="3" width="16" height="18" rx="3" />
      <path d="M9 12l2.2 2.2L16 9.5" />
    </svg>
  )
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="login-icon" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 21s7-6.2 7-11.5A7 7 0 1 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="login-icon login-icon--check" fill="none" stroke="currentColor" strokeWidth="3">
      <path d="M5 12l4 4 10-10" />
    </svg>
  )
}

export function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="login-icon login-icon--eye" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

export function EyeOffIcon() {
  return (
    <svg viewBox="0 0 24 24" className="login-icon login-icon--eye" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M2 12s4-7 10-7c1.9 0 3.6.5 5 1.3M22 12s-4 7-10 7c-1.9 0-3.6-.5-5-1.3M4 4l16 16" />
    </svg>
  )
}
