import SectionTitle from "@/components/typography/section-title.tsx"
import SectionSubtitle from "@/components/typography/section-subtitle.tsx"
import SkillsLoop from "@/components/default/display/skills-loop"
import {
  learningSkills,
  methodAndOthers,
  techStack,
  tools,
} from "@/lib/skillItemList"
import AccordionDefault from "@/components/default/display/accoridon-default"
import { listItem } from "@/lib/accordionItemList"
import { motion } from "motion/react"
import BoxedButton from "@/components/default/button/boxed-button"
import { TrendingUp } from "@/components/animate-ui/icons/trending-up"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { useState } from "react"
import { X } from "lucide-react"

const Skill = () => {
  const [open, setOpen] = useState(false)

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

      <div className={"mt-4 flex w-full justify-center"}>
        <BoxedButton //
          label={"Currently Learning"}
          className={"w-fit"}
          icon={<TrendingUp className={"size-4 lg:size-6"} />}
          onClick={() => {
            setOpen(true)
          }}
        />
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          data-lenis-prevent
          className={
            "flex max-h-[80dvh] w-[94%] max-w-[94%] flex-col overflow-hidden rounded-none bg-background lg:w-1/2 lg:max-w-1/2"
          }
        >
          <div
            className={
              "flex h-14 shrink-0 items-center justify-between bg-background px-2"
            }
          >
            <DialogTitle className={"text-xl font-semibold lg:text-2xl"}>
              Currently Learning Skills
            </DialogTitle>
            <DialogClose
              aria-label="Close menu"
              className={"p-3 text-muted-foreground hover:text-foreground"}
            >
              <X className={"size-6"} />
            </DialogClose>
          </div>
          <div data-lenis-prevent className={"min-h-0 flex-1 overflow-y-auto"}>
            {learningSkills.map((item, index) => (
              <div key={`${index}-${item.title}`} className={"w-full pb-6"}>
                <motion.div
                  className={
                    "flex h-full w-full items-center gap-4 space-y-4 bg-card p-4"
                  }
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                >
                  <div className={"w-[12%]"}>
                    <img //
                      src={item.svgUrl}
                      className={"size-20"}
                    />
                  </div>
                  <div className={"w-[88%]"}>
                    <SectionTitle //
                      title={item.title}
                      className={"mb-3 text-lg font-semibold lg:text-xl"}
                    />
                    <SectionSubtitle //
                      subtitle={"Journey: "}
                      className={"mb-1 text-sm font-medium lg:text-lg"}
                    />
                    <ul
                      className={
                        "list-disc space-y-1 px-4 text-sm font-light md:text-base"
                      }
                    >
                      {item.journey.map((journ) => (
                        <li key={journ}>{journ}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Skill
