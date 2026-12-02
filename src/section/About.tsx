import { motion } from "motion/react"
import SectionTitle from "@/components/typography/section-title.tsx"
import SectionDescription from "@/components/typography/section-description.tsx"

const About = () => {
  return (
    <div
      id={"about"}
      className={`flex scroll-mt-20 flex-col px-4 py-8 md:items-center lg:flex-row lg:px-2 lg:py-0`}
    >
      <div
        className={
          "relative flex w-full items-center justify-center py-4 lg:w-[40%] lg:px-12 lg:py-8"
        }
      >
        <motion.div
          aria-hidden="true"
          className={
            "absolute top-0 right-0 hidden h-full w-px origin-top bg-border lg:block"
          }
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.8, margin: "0px 0px -20% 0px" }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <motion.div
          className={"w-full max-w-[30rem] border p-4"}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <img
            src={`https://ucarecdn.com/b2608909-4426-47ba-9c36-7ebadccbe600/-/scale_crop/800x800/`}
            className={"w-full"}
          />
        </motion.div>
      </div>
      <motion.div
        className={
          "flex w-full flex-col justify-center py-4 md:w-[80%] lg:w-[48%] lg:px-8 lg:py-8"
        }
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className={"mb-4 lg:mb-6"}>
          <SectionTitle title={"Get to Know"} />
        </div>
        <SectionDescription
          description={`I’m a Graduated Computer Science from Soegijapranata Catholic University. Specializing in Fullstack Web & Mobile Development.
          Across my projects, I focus on building end-to-end applications—from responsive frontends with Next.js, React, and React Native to reliable backends with Golang, Laravel, and PostgreSQL. Beyond core app development, I also integrate AI capabilities and workflow automations (ex. n8n) to streamline processes and build smarter solutions.`}
        />
      </motion.div>
    </div>
  )
}

export default About
