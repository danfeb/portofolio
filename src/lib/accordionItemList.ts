import type { listItems } from "@/types/ComponentTypes"
import { methodAndOthers, techStack, tools } from "./skillItemList"

export const listItem: listItems[] = [
  {
    title: "TECHSTACK",
    value: "techstack",
    skillItem: techStack,
  },
  {
    title: "TOOLS",
    value: "tools",
    skillItem: tools,
  },
  {
    title: "METHOD & OTHERS",
    value: "method",
    skillItem: methodAndOthers,
  },
]
