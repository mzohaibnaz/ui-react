import * as React from "react"
import { type VariantProps } from "@mzohaibnaz/ui-core/utils"
import { alertVariants } from "@mzohaibnaz/ui-core/components/alert"

import { Alert as UIAlert, AlertTitle, AlertDescription } from "@/components/ui/alert"

export type alertProps = {
  title: string,
  description: string,
  className?: string,
  icon?: React.ReactNode,
} & VariantProps<typeof alertVariants>

export const Alert = ({
  title,
  description,
  className,
  icon,
  variant,
}: alertProps) => {
  return (
    <UIAlert variant={variant} className={className}>
      {icon && icon}
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>
        {description}
      </AlertDescription>
    </UIAlert>
  )
}
