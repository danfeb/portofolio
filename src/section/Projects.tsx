import ProjectsLoop from "@/components/default/display/projects-loop"
import SectionTitle from "@/components/typography/section-title"
import { listProjects } from "@/lib/projectList"
import { motion } from "motion/react"
const Projects = () => {
  return (
    <div
      id={"projects"}
      className={
        "flex scroll-mt-20 flex-col items-center justify-center px-4 py-10 lg:px-26"
      }
    >
      <motion.div //
        className={"mb-6"}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <SectionTitle //
          title={"Ship to Production"}
        />
      </motion.div>
      <div className={"flex w-full flex-col gap-6 md:w-[74%] lg:gap-10"}>
        <ProjectsLoop //
          listProject={listProjects}
        />
      </div>
    </div>
  )
}

export default Projects
