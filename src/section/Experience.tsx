import Timeline from "@/components/default/display/timeline"
import SectionTitle from "@/components/typography/section-title"
import { listTimelines } from "@/lib/timelineItemList"
import { motion } from "motion/react"
import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number"
import { SlidingNumber } from "@animate-ui/react/primitives/texts/sliding-number"

const Experience = () => {
  const startDate = new Date(2024, 0, 1)
  const currentDate = new Date()

  let totalMonths =
    (currentDate.getFullYear() - startDate.getFullYear()) * 12 +
    (currentDate.getMonth() - startDate.getMonth())
  if (currentDate.getDate() < startDate.getDate()) totalMonths -= 1

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12
  const yearUnit = years === 1 ? "year" : "years"
  const monthUnit = months === 1 ? "month" : "months"

  return (
    <div
      id={"experience"}
      className={"scroll-mt-20 px-4 py-10 md:px-26 lg:flex lg:gap-4"}
    >
      <motion.div
        className={"flex h-fit gap-1 lg:sticky lg:top-20 lg:w-[40%] lg:gap-3"}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className={"flex items-center p-2"}>
          <span
            className={
              "rounded-full bg-white px-1.25 py-1 font-mono text-xl text-accent lg:px-2.25 lg:py-2 lg:text-2xl"
            }
          >
            <CountingNumber
              number={years}
              fromNumber={0}
              inView
              inViewMargin={"0px 0px -25% 0px"}
            />
            +
          </span>
        </div>
        <div className={"flex flex-col"}>
          <div
            className={
              "flex items-center gap-2 font-mono text-sm lg:mb-1 lg:text-base"
            }
          >
            <span className={"font-light text-white/90"}>Years of</span>
          </div>
          <SectionTitle //
            title={"Turning Ideas"}
          />
          <span
            className={
              "mt-2 mb-2 w-fit bg-white p-1 px-2 font-mono text-sm text-accent lg:mt-3 lg:mb-3 lg:text-base"
            }
          >
            Into Reality & Still Evolving
          </span>
          <span
            className={
              "flex gap-2 font-mono text-sm font-extralight text-white/80"
            }
          >
            (
            <span className={"flex items-center gap-1 italic"}>
              <SlidingNumber
                number={years}
                fromNumber={0}
                inView
                inViewMargin={"0px 0px -25% 0px"}
              />
              <span>{yearUnit}</span>
              <SlidingNumber
                number={months}
                fromNumber={0}
                inView
                inViewMargin={"0px 0px -25% 0px"}
              />
              <span>{monthUnit}</span>
            </span>
            )
          </span>
        </div>
      </motion.div>
      <div className={"mt-6 w-full lg:mt-0 lg:w-[60%]"}>
        <Timeline //
          listTimeline={listTimelines}
        />
      </div>
    </div>
  )
}

export default Experience
