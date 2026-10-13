import { ModuleBrandIconImage } from '@/components/core/icons/moduleIcons/ModuleBrandIconImage'

type TravelModuleIconProps = {
  readonly className?: string
}

/**
 * Created at: 12/10/2026
 * Author: Vitor Guimarães TI
 * Module: Icons
 * Description: Travel module brand mark sourced from the shared SVG asset.
 */
export function TravelModuleIcon({ className }: TravelModuleIconProps) {
  return <ModuleBrandIconImage moduleId="travel" className={className} />
}
