/**
 * Created at: 01/09/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Joins CSS class names, skipping empty and false values.
 */

/**
 * Joins CSS class names, skipping empty and false values.
 */
export function joinClassNames(
  ...classNames: Array<string | undefined | false>
): string {
  return classNames.filter(Boolean).join(' ')
}
