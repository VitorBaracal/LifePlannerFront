import type { LucideProps } from 'lucide-react'
import {
  ArrowUpDown,
  BarChart3,
  Building2,
  Calendar,
  CalendarDays,
  CreditCard,
  FileText,
  Folder,
  LayoutDashboard,
  LayoutTemplate,
  List,
  Package,
  Plane,
  Settings,
  Tag,
  Target,
  Trash2,
  Wallet,
  Zap,
} from 'lucide-react'

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Lucide icons used by module sidebar nav items.
 */

const NAV_ICON_PROPS: LucideProps = {
  size: 18,
  strokeWidth: 2,
  'aria-hidden': true,
}

export function NavIconDashboard() {
  return <LayoutDashboard {...NAV_ICON_PROPS} />
}

export function NavIconSprint() {
  return <Zap {...NAV_ICON_PROPS} />
}

export function NavIconList() {
  return <List {...NAV_ICON_PROPS} />
}

export function NavIconFolder() {
  return <Folder {...NAV_ICON_PROPS} />
}

export function NavIconCalendar() {
  return <Calendar {...NAV_ICON_PROPS} />
}

export function NavIconTag() {
  return <Tag {...NAV_ICON_PROPS} />
}

export function NavIconTarget() {
  return <Target {...NAV_ICON_PROPS} />
}

export function NavIconTemplate() {
  return <LayoutTemplate {...NAV_ICON_PROPS} />
}

export function NavIconWallet() {
  return <Wallet {...NAV_ICON_PROPS} />
}

export function NavIconTransfer() {
  return <ArrowUpDown {...NAV_ICON_PROPS} />
}

export function NavIconCard() {
  return <CreditCard {...NAV_ICON_PROPS} />
}

export function NavIconChart() {
  return <BarChart3 {...NAV_ICON_PROPS} />
}

export function NavIconPlane() {
  return <Plane {...NAV_ICON_PROPS} />
}

export function NavIconBooking() {
  return <CalendarDays {...NAV_ICON_PROPS} />
}

export function NavIconHotel() {
  return <Building2 {...NAV_ICON_PROPS} />
}

export function NavIconDoc() {
  return <FileText {...NAV_ICON_PROPS} />
}

export function NavIconPack() {
  return <Package {...NAV_ICON_PROPS} />
}

export function NavIconPreferences() {
  return <Settings {...NAV_ICON_PROPS} />
}

export function NavIconTrash() {
  return <Trash2 {...NAV_ICON_PROPS} />
}
