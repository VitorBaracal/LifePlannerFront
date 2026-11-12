import type { ReactNode } from 'react'
import { ChecklistIcon, CheckIcon, PinIcon, WalletIcon } from '@/features/sys/login/LoginIcons'
import { EnumAppDictionary } from '@/shared/enums/app/core/dictionary/EnumAppDictionary'
import { useAppDictionary } from '@/shared/hooks/app/useAppDictionary'

/**
 * Created at: 25/08/2026
 * Author: Cauã Tobias 
 * Module: Sys
 * Description: Ambient proof card rendered on the login visual panel, showcasing one product module.
 */

export type FloatingCardVariant = 'finance' | 'tasks' | 'travel'

export type FloatingCardProps = {
  readonly variant: FloatingCardVariant
}

const LABEL: Record<FloatingCardVariant, (typeof EnumAppDictionary.usr)[keyof typeof EnumAppDictionary.usr]> = {
  finance: EnumAppDictionary.usr.LOGIN_CARD_FINANCE,
  tasks: EnumAppDictionary.usr.LOGIN_CARD_TASKS,
  travel: EnumAppDictionary.usr.LOGIN_CARD_TRAVEL,
}

const ICON: Record<FloatingCardVariant, ReactNode> = {
  finance: <WalletIcon />,
  tasks: <ChecklistIcon />,
  travel: <PinIcon />,
}

export function FloatingCard({ variant }: FloatingCardProps) {
  const dictionary = useAppDictionary()

  return (
    <div className={`floating-card floating-card--${variant}`}>
      <p className="floating-card__label">
        <span className={`floating-card__badge floating-card__badge--${variant}`}>{ICON[variant]}</span>
        {dictionary(LABEL[variant])}
      </p>
      {variant === 'finance' && <FinanceBody />}
      {variant === 'tasks' && <TasksBody />}
      {variant === 'travel' && <TravelBody />}
    </div>
  )
}

function FinanceBody() {
  const dictionary = useAppDictionary()

  return (
    <>
      <div className="floating-card__amount">{dictionary(EnumAppDictionary.usr.LOGIN_SAMPLE_AMOUNT)}</div>
      <div className="floating-card__progress-track">
        <div className="floating-card__progress-fill" />
      </div>
      <p className="floating-card__caption">{dictionary(EnumAppDictionary.usr.LOGIN_SAMPLE_BUDGET)}</p>
    </>
  )
}

function TasksBody() {
  const dictionary = useAppDictionary()

  return (
    <ul className="floating-card__task-list">
      <TaskItem done>{dictionary(EnumAppDictionary.usr.LOGIN_SAMPLE_HOTEL)}</TaskItem>
      <TaskItem done>{dictionary(EnumAppDictionary.usr.LOGIN_SAMPLE_CARD)}</TaskItem>
      <TaskItem>{dictionary(EnumAppDictionary.usr.LOGIN_SAMPLE_FLIGHT)}</TaskItem>
    </ul>
  )
}

function TravelBody() {
  const dictionary = useAppDictionary()

  return (
    <>
      <div className="floating-card__route">
        <Dot active />
        <Dash />
        <Dot active />
        <Dash />
        <Dot />
      </div>
      <p className="floating-card__caption">{dictionary(EnumAppDictionary.usr.LOGIN_SAMPLE_TRIP)}</p>
    </>
  )
}

function TaskItem({ done, children }: { readonly done?: boolean; readonly children: ReactNode }) {
  return (
    <li className="floating-card__task">
      <span className={`floating-card__task-check${done ? ' floating-card__task-check--done' : ''}`}>
        {done && <CheckIcon />}
      </span>
      <span className={done ? 'floating-card__task-label--done' : undefined}>{children}</span>
    </li>
  )
}

function Dot({ active }: { readonly active?: boolean }) {
  return <span className={`floating-card__dot${active ? ' floating-card__dot--active' : ''}`} />
}

function Dash() {
  return <span className="floating-card__dash" />
}
