import { ModuleBrandIconImage } from '@/components/core/icons/moduleIcons/ModuleBrandIconImage'

type FinanceModuleIconProps = {
  readonly className?: string
}

/**
 * Created at: 12/10/2026
 * Author: Vitor Guimarães TI
 * Module: Icons
 * Description: Finance module brand mark sourced from the shared asset.
 */
export function FinanceModuleIcon({ className }: FinanceModuleIconProps) {
  return <ModuleBrandIconImage moduleId="finance" className={className} />
}
