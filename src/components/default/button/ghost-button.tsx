import * as React from "react"
import { AnimateIcon } from "@animate-ui/react/icons"
import type { ButtonProps } from "@/types/ComponentPropsInterfaces.ts"
import { Button } from "@/components/ui/button.tsx"
import { cn } from "@/lib/utils.ts"

const GhostButton: React.FC<ButtonProps> = ({
  label,
  icon,
  className,
  href,
  ...props
}) => {
  return (
    <AnimateIcon asChild animateOnHover animateOnTap>
      <Button
        size={"lg"}
        variant={"ghost"}
        className={cn(
          "gap-2 p-6 font-mono text-base font-normal lg:text-xl",
          className
        )}
        nativeButton={href ? false : undefined}
        render={
          href ? <a href={href} target="_blank" rel="noreferrer" /> : undefined
        }
        {...props}
      >
        {icon}
        {label}
      </Button>
    </AnimateIcon>
  )
}

export default GhostButton
