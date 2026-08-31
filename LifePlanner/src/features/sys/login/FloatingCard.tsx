import type { ReactNode } from 'react'
import { ChecklistIcon, CheckIcon, PinIcon, WalletIcon } from '@/features/sys/login/LoginIcons'

/**
 * Created at: 25/08/2026
 * Author: Bird Tech Solutions
 * Module: Sys
 * Description: Ambient proof card rendered on the login visual panel, showcasing one product module.
 */

export type FloatingCardVariant = 'finance' | 'tasks' | 'travel'

export type FloatingCardProps = {
  readonly variant: FloatingCardVariant
}

const LABEL: Record<FloatingCardVariant, string> = {
  finance: 'Financeiro',
  tasks: 'Tarefas',
  travel: 'Viagens',
}

const ICON: Record<FloatingCardVariant, ReactNode> = {
  finance: <WalletIcon />,
  tasks: <ChecklistIcon />,
  travel: <PinIcon />,
}

export function FloatingCard({ variant }: FloatingCardProps) {
  return (
    <div className={`floating-card floating-card--${variant}`}>
      <p className="floating-card__label">
        <span className={`floating-card__badge floating-card__badge--${variant}`}>{ICON[variant]}</span>
        {LABEL[variant]}
      </p>
      {variant === 'finance' && <FinanceBody />}
      {variant === 'tasks' && <TasksBody />}
      {variant === 'travel' && <TravelBody />}
    </div>
  )
}

function FinanceBody() {
  return (
    <>
      <div className="floating-card__amount">R$ 3.200</div>
      <div className="floating-card__progress-track">
        <div className="floating-card__progress-fill" />
      </div>
      <p className="floating-card__caption">82% do orçamento de viagem</p>
    </>
  )
}

function TasksBody() {
  return (
    <ul className="floating-card__task-list">
      <TaskItem done>Reservar hotel</TaskItem>
      <TaskItem done>Pagar cartão</TaskItem>
      <TaskItem>Confirmar voo</TaskItem>
    </ul>
  )
}

function TravelBody() {
  return (
    <>
      <div className="floating-card__route">
        <Dot active />
        <Dash />
        <Dot active />
        <Dash />
        <Dot />
      </div>
      <p className="floating-card__caption">Dia 2 de 5 — Lisboa</p>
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
