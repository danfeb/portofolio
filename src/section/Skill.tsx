import SectionTitle from "@/components/typography/section-title.tsx"
import SectionSubtitle from "@/components/typography/section-subtitle.tsx"
import SkillsLoop from "@/components/default/display/skills-loop"
import { methodAndOthers, techStack, tools } from "@/lib/skillItemList"
import AccordionDefault from "@/components/default/display/accoridon-default"
import { listItem } from "@/lib/accordionItemList"
import { motion } from "motion/react"

const Skill = () => {
  return (
    <div
      id={"skills"}
      className={
        "flex scroll-mt-20 flex-col items-center justify-center px-4 py-8 lg:px-16 lg:py-14"
      }
    >
      <motion.div
        className={"mb-6 md:mb-12"}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <SectionTitle title={"Core Stack"} />
      </motion.div>

      {/*SKILLS GRID*/}
      <div
        className={
          "hidden w-full md:grid md:grid-cols-1 md:space-y-6 lg:grid-cols-3 lg:p-0"
        }
      >
        <motion.div
          className={"flex flex-col items-center justify-start gap-4"}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <SectionSubtitle
            subtitle={"TECHSTACK"}
            className={"font-mono font-extralight"}
          />
          <div className={"w-full"}>
            <SkillsLoop //
              listSkills={techStack}
            />
          </div>
        </motion.div>
        <motion.div
          className={
            "flex flex-col items-center justify-start gap-4 lg:border-x"
          }
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <SectionSubtitle
            subtitle={"TOOLS"}
            className={"font-mono font-extralight"}
          />
          <div className={"w-full"}>
            <SkillsLoop //
              listSkills={tools}
            />
          </div>
        </motion.div>
        <motion.div
          className={"flex flex-col items-center justify-start gap-4"}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <SectionSubtitle
            subtitle={"METHOD & OTHERS"}
            className={"font-mono font-extralight"}
          />
          <div className={"w-full"}>
            <SkillsLoop //
              listSkills={methodAndOthers}
            />
          </div>
        </motion.div>
      </div>

      {/*SKILLS ACCORDION*/}
      <div className={"block w-full md:hidden"}>
        <AccordionDefault listItems={listItem} />
      </div>
    </div>
  )
}

export default Skill
