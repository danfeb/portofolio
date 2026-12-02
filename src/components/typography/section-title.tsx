import * as React from "react"
import type { SectionTitleProps } from "@/types/ComponentPropsInterfaces.ts"
import { cn } from "@/lib/utils"

const SectionTitle: React.FC<SectionTitleProps> = ({ title, className }) => {
  return (
    <h1 className={cn("text-4xl font-semibold lg:text-5xl", className)}>
      {title}
    </h1>
  )
}

export default SectionTitle
