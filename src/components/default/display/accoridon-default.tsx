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
  const handleValueChange = (value: string[]) => {
    const openedValue = value[0]
    if (!openedValue) return

    const index = listItems.findIndex((item) => item.value === openedValue)
    if (index === -1) return

    window.setTimeout(() => {
      const element = document.getElementById(`${index}-${openedValue}`)
      if (!element) return

      const offset = parseFloat(getComputedStyle(element).scrollMarginTop) || 0
      if (element.getBoundingClientRect().top < offset) {
        element.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }, 360)
  }

  return (
    <Accordion
      defaultValue={[listItems[0].value]}
      multiple={false}
      onValueChange={handleValueChange}
      className={"w-full gap-2"}
    >
      {listItems.map((item, index) => (
        <motion.div
          initial={{ y: 40 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
          id={`${index}-${item.value}`}
          className={"scroll-mt-20"}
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
