import { Download } from 'lucide-react'
import { BaseList } from '@/components/core/list/BaseList'
import { joinClassNames } from '@/shared/utils/components/core/joinClassNames'
import type { BaseTableExportPanelProps } from '@/shared/types/app/components/shared/table/layout/panels/settings/export/BaseTableExportPanelTypes'

/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Export options sub-panel for the Customize Table settings drawer.
 */
export function BaseTableExportPanel({ onExportCsv, className }: BaseTableExportPanelProps) {
  return (
    <div className={joinClassNames('base-table-export-panel', className)}>
      <div className="base-table-export-panel__content">
        <BaseList aria-label="Export Options">
          <li className="base-list-item">
            <button
              type="button"
              className="base-list-item__button"
              disabled={!onExportCsv}
              onClick={onExportCsv}
            >
              <span className="base-list-item__leading">
                <Download size={18} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="base-list-item__content">
                <span className="base-list-item__label">Export As CSV</span>
              </span>
            </button>
          </li>
        </BaseList>
      </div>
    </div>
  )
}
