import * as React from "react"
import type {
  listItems,
  listProject,
  listTimeline,
  skillItem,
} from "./ComponentTypes"

export interface DividerProps {
  id?: string
  className?: string
}

export interface SpotlightConfig {
  radius?: number
  brightness?: number
  color?: string
  smoothing?: number
}

export interface SpotlightCursorProps {
  config?: SpotlightConfig
  className?: string
}

export interface SectionTitleProps {
  title: string
  className?: string
}

export interface SectionDescriptionProps {
  description: string
  className?: string
}

export interface SectionSubtitleProps {
  subtitle: string
  className?: string
}

export interface ButtonProps {
  label?: string
  icon?: React.ReactNode
  className?: string
  href?: string
  onClick?: React.MouseEventHandler<HTMLButtonElement>
}

export interface SkillsLoopProps {
  listSkills: skillItem[]
}

export interface AccordionDefaultProps {
  listItems: listItems[]
}

export interface TimelineProps {
  listTimeline: listTimeline[]
}

export interface ProjectsLoopProps {
  listProject: listProject[]
}

export interface TechTooltipProps {
  tech: skillItem
}
