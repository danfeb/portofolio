import * as React from "react"
import type { SectionDescriptionProps } from "@/types/ComponentPropsInterfaces.ts"
import { cn } from "@/lib/utils.ts"

const SectionDescription: React.FC<SectionDescriptionProps> = ({
  description,
  className,
}) => {
  return (
    <span
      className={cn(
        "text-base font-extralight text-white/80 md:text-lg",
        className
      )}
    >
      {description}
    </span>
  )
}

export default SectionDescription
