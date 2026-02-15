import * as React from "react"
import { cn, type VariantProps } from "@mzohaibnaz/ui-core/utils"
import { headerVariants } from "@mzohaibnaz/ui-core/components/header"

export type headerProps = {
  logo: React.ReactNode,
  actions: React.ReactNode,
  className?: string,
} & VariantProps<typeof headerVariants>

export const Header = ({
  logo,
  actions,
  size,
  bordered,
  elevated,
  sticky,
  className,
  variant,
}: headerProps) => {
  return (
    <div className={cn(headerVariants({ variant, size, bordered, elevated, sticky, className }))}>
      {logo && <div>{logo}</div>}
      {actions && <div>{actions}</div>}
    </div>
  )
}
