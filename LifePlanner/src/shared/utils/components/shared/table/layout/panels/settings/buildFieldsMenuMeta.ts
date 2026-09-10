/**
 * Created at: 07/09/2026
 * Author: Vitor Guimarães TI
 * Module: Shared
 * Description: Builds the meta label for the Fields row in the customize-view settings menu.
 */
export function buildFieldsMenuMeta(visibleCount: number): string {
  if (visibleCount === 0) {
    return 'None'
  }

  return `${visibleCount} shown`
}
