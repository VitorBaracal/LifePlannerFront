import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type {
  SideBarContextItem,
  SideBarContextSection,
} from '@/shared/mappers/entities/navigation/SideBarTypes'

type SideBarContextProps = {
  readonly context: SideBarContextSection
}

/**
 * Renders the inner content of a context row based on item kind.
 */
function SideBarContextRowContent({ item }: { readonly item: SideBarContextItem }) {
  if (item.kind === 'task') {
    return (
      <>
        <span
          className="side-bar__context-dot"
          style={{ background: item.statusColor }}
          aria-hidden="true"
        />
        <span className="side-bar__context-label">{item.label}</span>
        <span className="side-bar__context-meta">{item.time}</span>
      </>
    )
  }

  if (item.kind === 'transaction') {
    return (
      <>
        <span
          className="side-bar__context-dot"
          style={{ background: item.accentColor }}
          aria-hidden="true"
        />
        <span className="side-bar__context-label">{item.label}</span>
        <span
          className={[
            'side-bar__context-meta',
            item.amountTone === 'positive'
              ? 'side-bar__context-meta--positive'
              : 'side-bar__context-meta--negative',
          ].join(' ')}
        >
          {item.amount}
        </span>
      </>
    )
  }

  return (
    <>
      <span
        className="side-bar__context-thumb"
        style={{ background: item.thumbnailColor }}
        aria-hidden="true"
      />
      <div className="side-bar__context-trip-text">
        <span className="side-bar__context-label">{item.label}</span>
        <span className="side-bar__context-meta">{item.dateRange}</span>
      </div>
      <span className="side-bar__context-badge">{item.statusLabel}</span>
    </>
  )
}

/**
 * Wraps context row content with Link when navigable, otherwise a static row.
 */
function SideBarContextRow({ item }: { readonly item: SideBarContextItem }) {
  const className = [
    'side-bar__context-item',
    item.kind === 'trip' ? 'side-bar__context-item--trip' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const content: ReactNode = <SideBarContextRowContent item={item} />

  if (item.navigable === false) {
    return (
      <li>
        <div className={className}>{content}</div>
      </li>
    )
  }

  return (
    <li>
      <Link to={item.to} className={className}>
        {content}
      </Link>
    </li>
  )
}

/**
 * Created at: 13/07/2026
 * Author: Vitor Guimarães TI
 * Module: Navigation
 * Description: Module context panel (tasks today, latest transactions, upcoming trips).
 */
export function SideBarContext({ context }: SideBarContextProps) {
  return (
    <section className="side-bar__context" aria-label={context.title}>
      <div className="side-bar__context-header">
        <h2 className="side-bar__context-title">{context.title}</h2>
        <span className="side-bar__context-count">{context.count}</span>
      </div>

      <ul className="side-bar__context-list">
        {context.items.map((item) => (
          <SideBarContextRow key={item.id} item={item} />
        ))}
      </ul>

      {context.seeAllLabel ? (
        context.seeAllNavigable === false || !context.seeAllTo ? (
          <button type="button" className="side-bar__context-see-all">
            {context.seeAllLabel}
          </button>
        ) : (
          <Link to={context.seeAllTo} className="side-bar__context-see-all">
            {context.seeAllLabel}
          </Link>
        )
      ) : null}
    </section>
  )
}
