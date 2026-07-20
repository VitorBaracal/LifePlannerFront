import {
  EnumFrontException,
  formatFrontException,
} from '@/shared/enums/app/exceptions/EnumFrontException'

export type ParsedSvgIcon = {
  readonly viewBox: string
  readonly paths: readonly string[]
}

const VIEW_BOX_PATTERN = /viewBox=["']([^"']+)["']/i
const PATH_D_PATTERN = /\bd=["']([^"']+)["']/gi

/**
 * Created at: 08/07/2026
 * Author: Vitor Guimarães TI
 * Module: Core
 * Description: Extracts viewBox and path data from a raw SVG string for inline rendering.
 */
export function parseSvgAsset(svgContent: string): ParsedSvgIcon {
  const viewBoxMatch = VIEW_BOX_PATTERN.exec(svgContent)
  const viewBox = viewBoxMatch?.[1] ?? '0 0 24 24'

  const paths: string[] = []
  let pathMatch: RegExpExecArray | null

  while ((pathMatch = PATH_D_PATTERN.exec(svgContent)) !== null) {
    paths.push(pathMatch[1])
  }

  if (paths.length === 0) {
    throw new Error(formatFrontException(EnumFrontException.FNT00007))
  }

  return { viewBox, paths }
}
