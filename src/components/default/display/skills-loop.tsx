import type { SkillsLoopProps } from "@/types/ComponentPropsInterfaces"
import type React from "react"
import { isMobile } from "react-device-detect"
import SectionDescription from "../../typography/section-description"
import { cn } from "@/lib/utils"
import { motion } from "motion/react"

const SkillsLoop: React.FC<SkillsLoopProps> = ({ listSkills }) => {
  const useBlur = !isMobile

  return (
    <div className={"grid grid-cols-3 space-y-4"}>
      {listSkills.map((item) => {
        return (
          <motion.div
            key={item.title}
            className={
              "flex h-full flex-col items-center justify-between gap-2 p-2"
            }
            initial={useBlur ? { opacity: 0, filter: "blur(20px)" } : {}}
            whileInView={useBlur ? { opacity: 1, filter: "blur(0px)" } : {}}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.img
              src={item.svgUrl}
              className={cn("size-10", item.className)}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            <motion.div
              className={"flex h-full"}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <SectionDescription
                description={item.title}
                className={"text-center font-mono text-xs text-white/80"}
              />
            </motion.div>
          </motion.div>
        )
      })}
    </div>
  )
}

export default SkillsLoop
