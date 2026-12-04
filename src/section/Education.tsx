import { motion } from "motion/react"
import { isMobile, isTablet } from "react-device-detect"
import {
  PreviewLinkCard,
  PreviewLinkCardImage,
  PreviewLinkCardPopup,
  PreviewLinkCardPortal,
  PreviewLinkCardPositioner,
  PreviewLinkCardTrigger,
} from "@animate-ui/react/primitives/base-ui/preview-link-card"
import SectionSubtitle from "@/components/typography/section-subtitle.tsx"
import SectionDescription from "@/components/typography/section-description.tsx"
import BoxedButton from "@/components/default/button/boxed-button.tsx"
import { SquareArrowOutUpRight } from "@/components/animate-ui/icons/square-arrow-out-up-right.tsx"

const FINAL_PROJECT = {
  href: "https://repository.unika.ac.id/37228/",
  title:
    "THE USE OF DATA BALANCING USING STANDARD DEVIATION AS THE HYPERPARAMETER TUNING FOR INDONESIA HIGHWAY VEHICLE GROUP DETECTION FOR YOLOV5, YOLOV7, AND YOLOV8",
  description:
    "FEBRIAN, DANIEL (2024) THE USE OF DATA BALANCING USING STANDARD DEVIATION AS THE HYPERPARAMETER TUNING FOR INDONESIA HIGHWAY VEHICLE GROUP DETECTION FOR YOLOV5, YOLOV7, AND YOLOV8. S1 thesis, UNIVERSITAS KATOLIK SOEGIJAPRANATA.",
  domain: "repository.unika.ac.id",
  image: "/img.png",
}

const Education = () => {
  const logoVariants = {
    monochrome: {
      filter: "grayscale(100%) brightness(0) invert(1)",
    },
    color: {
      filter: "grayscale(0%)",
    },
  }

  const fadeVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  }

  return (
    <motion.div
      id={"education"}
      className={
        "flex flex-col items-center justify-center px-4 py-8 lg:px-26 lg:py-16"
      }
      variants={fadeVariants}
      initial={["monochrome", "hidden"]}
      whileHover={!(isMobile || isTablet) ? "color" : undefined}
      whileInView={isMobile || isTablet ? ["color", "visible"] : "visible"}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.img //
        src="/scu-logo.svg"
        className={"mb-4 hidden w-34 lg:block"}
        variants={logoVariants}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
        }}
      />

      <motion.img //
        src="/scu-logo.svg"
        className={"mb-4 block w-34 lg:hidden"}
        variants={logoVariants}
        transition={{
          duration: 0.5,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <motion.div
        className={"mb-2"}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <SectionSubtitle //
          subtitle={"Bachelor of Computer Science"}
          className={"text-2xl lg:text-4xl"}
        />
      </motion.div>
      <motion.div
        className={"mb-1"}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <SectionDescription
          description={"August 2021 - December 2024"}
          className={"text-xl font-normal lg:text-2xl"}
        />
      </motion.div>
      <motion.div
        className={"mb-10"}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <SectionDescription
          description={"GPA OF 3.92/4.0"}
          className={"font-mono text-lg font-light lg:text-xl"}
        />
      </motion.div>
      <PreviewLinkCard
        href={FINAL_PROJECT.href}
        src={FINAL_PROJECT.image}
        width={320}
        height={180}
      >
        <PreviewLinkCardTrigger
          render={
            <BoxedButton
              label={"FINAL PROJECT"}
              href={FINAL_PROJECT.href}
              icon={<SquareArrowOutUpRight className="size-4 lg:size-6" />}
            />
          }
        />
        <PreviewLinkCardPortal>
          <PreviewLinkCardPositioner
            side={"top"}
            sideOffset={12}
            className="z-999"
          >
            <PreviewLinkCardPopup
              target={"_blank"}
              rel={"noreferrer"}
              className="w-80 overflow-hidden rounded-lg border bg-popover text-popover-foreground shadow-lg"
            >
              <PreviewLinkCardImage
                alt={FINAL_PROJECT.title}
                className="h-40 w-full object-cover"
              />
              <div className="space-y-1 p-4">
                <p className="line-clamp-2 text-xs leading-snug font-semibold">
                  {FINAL_PROJECT.title}
                </p>
                <p className="line-clamp-3 text-xs text-white/80">
                  {FINAL_PROJECT.description}
                </p>
                <p className="pt-1 font-mono text-[11px] text-white/80">
                  {FINAL_PROJECT.domain}
                </p>
              </div>
            </PreviewLinkCardPopup>
          </PreviewLinkCardPositioner>
        </PreviewLinkCardPortal>
      </PreviewLinkCard>
    </motion.div>
  )
}

export default Education
