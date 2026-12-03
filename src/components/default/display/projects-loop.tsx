import { SquareArrowOutUpRight } from "@/components/animate-ui/icons/square-arrow-out-up-right"
import { AnimateIcon } from "@animate-ui/react/icons"
import type { ProjectsLoopProps } from "@/types/ComponentPropsInterfaces"
import { useEffect, useState, type FC, type MouseEvent } from "react"
import { motion } from "motion/react"
import { isMobile, isTablet } from "react-device-detect"
import { LockKeyhole } from "@/components/animate-ui/icons/lock-keyhole"
import SectionTitle from "@/components/typography/section-title"

type Project = ProjectsLoopProps["listProject"][number]

const ProjectCard: FC<{
  project: Project
  index: number
  isRevealed: boolean
  onReveal: () => void
}> = ({ project, index, isRevealed, onReveal }) => {
  const isTouch = isMobile || isTablet
  const hasLiveSite = Boolean(project.liveSite)

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isTouch) {
      if (!hasLiveSite) event.preventDefault()
      return
    }

    if (!isRevealed) {
      event.preventDefault()
      onReveal()
      return
    }

    if (!hasLiveSite) event.preventDefault()
  }

  const overlayClass = isTouch
    ? isRevealed
      ? "bg-black/60 opacity-100"
      : "bg-black/0 opacity-0"
    : "bg-black/0 opacity-0 group-hover:bg-black/60 group-hover:opacity-100"

  return (
    <motion.div
      className={`flex flex-col gap-6 bg-card p-4 lg:flex-row ${(index + 1) % 2 === 0 ? "lg:flex-row-reverse" : ""}`}
      initial={{
        opacity: 0,
        x: isTouch ? 0 : (index + 1) % 2 === 0 ? -80 : 80,
        y: isTouch ? 40 : 0,
      }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <div className={"border p-2 lg:w-[40%]"}>
        <AnimateIcon asChild animateOnHover>
          <a
            data-project-link
            href={hasLiveSite ? project.liveSite : undefined}
            target={hasLiveSite ? "_blank" : undefined}
            rel={hasLiveSite ? "noreferrer" : undefined}
            aria-label={
              hasLiveSite
                ? `Open ${project.title} live site`
                : `${project.title} access restricted`
            }
            onClick={handleClick}
            className={"group relative block cursor-pointer overflow-hidden"}
          >
            <img
              src={project.imageUrl}
              alt={project.title}
              className={"w-full"}
            />
            <div
              aria-hidden="true"
              className={`absolute inset-0 flex items-center justify-center gap-2 transition duration-300 ${overlayClass}`}
            >
              <span className={"font-mono text-sm text-white"}>
                {hasLiveSite ? "Visit live site" : "Access restricted"}
              </span>
              {hasLiveSite ? (
                <SquareArrowOutUpRight size={18} className={"text-white"} />
              ) : (
                <LockKeyhole size={18} className={"text-white"} />
              )}
            </div>
          </a>
        </AnimateIcon>
      </div>
      <div className={"flex h-auto flex-col justify-between lg:w-[60%]"}>
        <div className={"flex flex-col gap-1"}>
          <SectionTitle
            title={project.title}
            className={"text-lg font-semibold lg:text-xl"}
          />
          <span className={"mb-2 font-mono text-sm text-white/70"}>
            {project.period}
          </span>
          <span className={"text-sm text-white/80 lg:text-base"}>
            {project.description}
          </span>
        </div>
        <div className={"mt-5 flex w-full flex-col lg:mt-0"}>
          <div className={"mb-2"}>
            <span className={"font-mono text-sm font-light text-white/80"}>
              {`${project.type.toUpperCase()} :`}
            </span>
          </div>
          {project.typeComponent}
        </div>
      </div>
    </motion.div>
  )
}

const ProjectsLoop: FC<ProjectsLoopProps> = ({ listProject }) => {
  const [revealedKey, setRevealedKey] = useState<string | null>(null)

  useEffect(() => {
    if (!revealedKey) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Element | null
      if (!target?.closest("[data-project-link]")) {
        setRevealedKey(null)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [revealedKey])

  return (
    <>
      {listProject.map((project, index) => (
        <ProjectCard
          key={project.title}
          project={project}
          index={index}
          isRevealed={revealedKey === project.title}
          onReveal={() => setRevealedKey(project.title)}
        />
      ))}
    </>
  )
}

export default ProjectsLoop
