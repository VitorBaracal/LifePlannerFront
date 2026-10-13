import { ModuleBrandIconImage } from '@/components/core/icons/moduleIcons/ModuleBrandIconImage'

type TasksModuleIconProps = {
  readonly className?: string
}

/**
 * Created at: 12/10/2026
 * Author: Vitor Guimarães TI
 * Module: Icons
 * Description: Tasks module brand mark sourced from the shared asset.
 */
export function TasksModuleIcon({ className }: TasksModuleIconProps) {
  return <ModuleBrandIconImage moduleId="tasks" className={className} />
}
