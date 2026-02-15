import * as React from "react"
import { Slot } from "@radix-ui/react-slot"

import { cn, type VariantProps } from "@mzohaibnaz/ui-core/utils"
import { buttonVariants } from "@mzohaibnaz/ui-core/components/button"

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean,
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button }
