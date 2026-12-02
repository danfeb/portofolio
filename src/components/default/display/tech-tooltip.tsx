import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import type { TechTooltipProps } from "@/types/ComponentPropsInterfaces"
import { useState } from "react"

const TechTooltip: React.FC<TechTooltipProps> = ({ tech }) => {
  const [open, setOpen] = useState(false)

  return (
    <Tooltip open={open} onOpenChange={setOpen}>
      <TooltipTrigger
        closeOnClick={false}
        onClick={() => setOpen((prev) => !prev)}
        render={
          <img //
            src={tech.svgUrl}
            className={cn("w-[24px] cursor-pointer", tech.className)}
          />
        }
      />
      <TooltipContent className={"p-1"} side={"bottom"}>
        <p className={"text-center font-mono text-xs whitespace-pre-line"}>
          {tech.title}
        </p>
      </TooltipContent>
    </Tooltip>
  )
}

export default TechTooltip
