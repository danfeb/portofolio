import SkillsLoop from "@/components/default/display/skills-loop"
import SectionSubtitle from "@/components/typography/section-subtitle"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import type { AccordionDefaultProps } from "@/types/ComponentPropsInterfaces"
import type React from "react"
import { motion } from "motion/react"

const AccordionDefault: React.FC<AccordionDefaultProps> = ({ listItems }) => {
  return (
    <Accordion
      defaultValue={[listItems[0].value]}
      multiple={false}
      className={"w-full gap-2"}
    >
      {listItems.map((item) => (
        <motion.div
          initial={{ y: 40 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <AccordionItem
            key={item.value}
            value={item.value}
            className={"border-none bg-card px-4 py-2"}
          >
            <AccordionTrigger>
              <SectionSubtitle
                subtitle={item.title}
                className={"font-mono font-extralight"}
              />
            </AccordionTrigger>
            <AccordionContent>
              <SkillsLoop //
                listSkills={item.skillItem}
              />
            </AccordionContent>
          </AccordionItem>
        </motion.div>
      ))}
    </Accordion>
  )
}

export default AccordionDefault
