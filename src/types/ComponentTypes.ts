import type React from "react"

export type skillItem = {
  title: string
  svgUrl: string
  className?: string
}

export type listItems = {
  title: string
  value: string
  skillItem: skillItem[]
}

export type listTimeline = {
  title: string
  company: string
  companyLogo: string
  period: string
  description: string[]
  techstack: skillItem[]
}

export type listProject = {
  imageUrl: string
  title: string
  period: string
  description: string
  liveSite?: string
  type: "Associated With" | "Techstack"
  typeComponent: React.ReactNode
}

export type listLearningSkills = {
  title: string
  svgUrl: string
  journey: string[]
}
