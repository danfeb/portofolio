import { Badge } from "@/components/ui/badge"
import type { TimelineProps } from "@/types/ComponentPropsInterfaces"
import type React from "react"
import { motion } from "motion/react"
import TechTooltip from "./tech-tooltip"

const Timeline: React.FC<TimelineProps> = ({ listTimeline }) => {
  return (
    <>
      {listTimeline.map((item, index) => (
        <div className={"block gap-4 lg:flex"}>
          <motion.div
            className={"hidden flex-col items-center justify-start lg:flex"}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.8 }}
          >
            <div className={"relative flex items-center justify-center"}>
              {index === 0 && (
                <motion.span
                  aria-hidden="true"
                  className={"absolute inset-0 rounded-full bg-primary"}
                  variants={{
                    hidden: { opacity: 0, scale: 0.8 },
                    visible: {
                      opacity: [0, 0.6, 0],
                      scale: [1, 1.7, 1.9],
                      transition: {
                        duration: 2,
                        times: [0, 0.35, 1],
                        ease: "easeOut",
                        repeat: Infinity,
                        delay: 1.8,
                      },
                    },
                  }}
                />
              )}
              <motion.div
                className={`rounded-full border border-primary p-2 ${index === 0 ? "bg-primary" : ""}`}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { duration: 1, ease: "easeOut", delay: 0.8 },
                  },
                }}
              />
            </div>
            <motion.div
              className={`h-full w-px origin-bottom bg-white/70 ${index === listTimeline.length - 1 ? "hidden" : ""}`}
              variants={{
                hidden: { scaleY: 0 },
                visible: {
                  scaleY: 1,
                  transition: { duration: 0.8, ease: "easeOut" },
                },
              }}
            ></motion.div>
          </motion.div>
          <div className={"w-full pb-6"}>
            <motion.div
              className={"flex h-full flex-col space-y-4 bg-card p-4"}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className={"mb-4"}>
                <div className={"mb-3 flex items-center gap-4"}>
                  <div
                    className={
                      "max-w-10 overflow-hidden rounded-full md:max-w-12"
                    }
                  >
                    <img //
                      src={item.companyLogo}
                    />
                  </div>
                  <div>
                    <h2
                      className={"font-mono text-xs text-white/80 md:text-sm"}
                    >
                      {item.company}
                    </h2>
                    <h1 className={"text-lg font-semibold md:text-xl"}>
                      {item.title}
                    </h1>
                  </div>
                </div>
                <Badge
                  className={`rounded-xl bg-blue-950 p-3 text-blue-300 md:text-sm ${item.period.toUpperCase().includes("PRESENT") ? "bg-green-950 text-green-300" : ""}`}
                >
                  {item.period}
                </Badge>
              </div>
              <div>
                <ul
                  className={
                    "list-disc space-y-2 px-4 text-sm font-light md:text-base"
                  }
                >
                  {item.description.map((desc) => (
                    <li>{desc}</li>
                  ))}
                </ul>
              </div>
              <div className={"mt-5"}>
                <div className={"mb-2"}>
                  <span
                    className={"font-mono text-sm font-light text-white/80"}
                  >
                    {`MAIN TECHSTACK & TOOLS :`}
                  </span>
                </div>
                <div className={"flex flex-wrap gap-4"}>
                  {item.techstack.map((tech) => (
                    <TechTooltip key={tech.title} tech={tech} />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      ))}
    </>
  )
}

export default Timeline
