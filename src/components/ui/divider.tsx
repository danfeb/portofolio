import * as React from "react"
import type { DividerProps } from "@/types/ComponentPropsInterfaces.ts"
import { cn } from "@/lib/utils.ts"

const Divider: React.FC<DividerProps> = ({ id, className }) => {
  return <div id={id} className={cn("border-b-1 p-0", className)}></div>
}

export default Divider
