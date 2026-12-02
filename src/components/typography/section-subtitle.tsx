import * as React from "react"
import type { SectionSubtitleProps } from "@/types/ComponentPropsInterfaces.ts"
import { cn } from "@/lib/utils.ts"

const SectionSubtitle: React.FC<SectionSubtitleProps> = ({
  subtitle,
  className,
}) => {
  return (
    <h2 className={cn("text-xl font-semibold lg:text-3xl", className)}>
      {subtitle}
    </h2>
  )
}

export default SectionSubtitle
