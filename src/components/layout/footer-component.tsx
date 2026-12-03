import { motion, type Variants } from "motion/react"
import { SplittingText } from "@animate-ui/react/primitives/texts/splitting"
import Divider from "../ui/divider"

const whiteVariants: Variants = {
  rest: { opacity: 1 },
  hover: { opacity: 0 },
}

const colorVariants: Variants = {
  rest: { opacity: 0 },
  hover: { opacity: 1 },
}

type ContactLinkProps = {
  icon: string
  label: string
  hoverFilter?: string
  linkTo: string
}

const ContactLink = ({
  icon,
  label,
  hoverFilter,
  linkTo,
}: ContactLinkProps) => (
  <li>
    <motion.a
      href={linkTo}
      target={"_blank"}
      initial="rest"
      animate="rest"
      whileHover="hover"
      className={"flex items-center gap-3"}
      rel="noopener noreferrer"
    >
      <span className={"relative block size-5 shrink-0"}>
        <motion.img
          src={icon}
          alt=""
          aria-hidden="true"
          className={"absolute inset-0 size-5"}
          style={{ filter: "brightness(0) invert(1)" }}
          variants={whiteVariants}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
        <motion.img
          src={icon}
          alt=""
          aria-hidden="true"
          className={"absolute inset-0 size-5"}
          style={hoverFilter ? { filter: hoverFilter } : undefined}
          variants={colorVariants}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      </span>
      <span>{label}</span>
    </motion.a>
  </li>
)

const FooterComponent = () => {
  return (
    <>
      <div
        id={"contacts"}
        className={
          "flex flex-col justify-between gap-2 px-4 py-6 md:flex-row lg:px-14 lg:py-10"
        }
      >
        <div
          className={
            "mb-6 flex w-full flex-col items-center justify-start md:w-[50%] md:items-center md:justify-center lg:mb-0"
          }
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={"w-full md:w-fit"}
          >
            <h1 className={"font-mono text-3xl"}>{`Let's Build`}</h1>
            <div className={"mb-1"}></div>
            <h1
              className={
                "text-4xl font-bold tracking-[0.5rem] text-transparent [-webkit-text-stroke:2px_white] lg:text-6xl"
              }
            >
              <SplittingText
                text={"GREATNESS"}
                type={"chars"}
                inView
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", bounce: 0, duration: 4 }}
              />
            </h1>
          </motion.div>
        </div>
        <div className={"w-full md:w-[50%]"}>
          <div className={"w-full"}>
            <motion.h1
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={"text-3xl font-semibold"}
            >
              Get in Touch !
            </motion.h1>
            <div className={"mb-4 lg:mb-5"}></div>
            <ul
              className={
                "space-y-4 font-mono text-lg font-extralight text-white/90 underline underline-offset-5"
              }
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={"w-fit"}
              >
                <ContactLink
                  linkTo={"https://www.linkedin.com/in/danfeb/"}
                  icon={
                    "https://www.svgrepo.com/show/25824/linked-in-logo-of-two-letters.svg"
                  }
                  label={"Daniel Febrian"}
                  hoverFilter={
                    "invert(31%) sepia(95%) saturate(1352%) hue-rotate(177deg) brightness(92%) contrast(101%)"
                  }
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                className={"w-fit"}
              >
                <ContactLink
                  linkTo={"https://github.com/danfeb"}
                  icon={
                    "https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/github/default.svg"
                  }
                  label={"danfeb"}
                  hoverFilter={"invert(80%)"}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
                className={"w-fit"}
              >
                <ContactLink
                  linkTo={
                    "https://mail.google.com/mail/?view=cm&fs=1&to=danfeb.febrian007@gmail.com"
                  }
                  icon={"https://www.svgrepo.com/show/353812/google-gmail.svg"}
                  label={"danfeb.febrian007@gmail.com"}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 1, ease: "easeOut", delay: 1 }}
                className={"w-fit"}
              >
                <ContactLink
                  linkTo={"https://instagram.com/dfebz_"}
                  icon={
                    "https://www.svgrepo.com/show/303154/instagram-2016-logo.svg"
                  }
                  label={"dfebz_"}
                />
              </motion.div>
            </ul>
          </div>
        </div>
      </div>
      <Divider />
      <div
        className={
          "flex w-full justify-center px-4 py-3 font-mono text-xs font-extralight text-muted-foreground md:px-20 md:text-sm"
        }
      >
        {"Daniel Febrian • Last Update on 2 Dec 2026"}
      </div>
    </>
  )
}

export default FooterComponent
