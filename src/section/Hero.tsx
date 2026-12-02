import { motion } from "motion/react"
import { SwappingText } from "@/components/ui/swapping-text.tsx"

const Hero = () => {
  const WORDS = [
    "SOFTWARE ENGINEER",
    "ERP DEVELOPER",
    "WEB DEVELOPER",
    "MOBILE DEVELOPER",
    "FRONTEND DEVELOPER",
    "BACKEND DEVELOPER",
    "FULLSTACK DEVELOPER",
  ]

  return (
    <div
      id={"hero"}
      className={
        "flex h-160 flex-col items-center gap-8 px-4 md:h-[82vh] md:gap-20 md:px-26 lg:h-[84vh] lg:flex-row lg:gap-2 lg:px-26"
      }
    >
      <motion.div //
        className={"flex w-full flex-col lg:w-[60%]"}
        initial={{ opacity: 0 }}
        whileInView={{
          opacity: 1,
        }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h1
          className={
            "mb-2 text-[clamp(2rem,5vw,4.5rem)] font-extralight lg:mb-0"
          }
        >
          HI, I AM
        </h1>
        <div className="relative mb-4 inline-block px-2 text-[clamp(1.75rem,8.5vw,4rem)] whitespace-nowrap text-foreground lg:px-6">
          DANIEL FEBRIAN
          <motion.h1
            aria-hidden="true"
            className="absolute inset-0 w-fit bg-primary px-2 text-black lg:px-6"
            initial={{
              clipPath: "inset(0 100% 0 0)",
            }}
            animate={{
              clipPath: "inset(0 0% 0 0)",
            }}
            transition={{
              duration: 0.8,
              ease: "easeInOut",
            }}
          >
            DANIEL FEBRIAN
          </motion.h1>
        </div>
        <motion.div
          className={"flex items-center gap-1 text-gray-300"}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
            delay: 1,
          }}
        >
          <span className={"text-3xl text-emerald-400"}>&#183;</span>
          <span className="inline-grid justify-items-start font-mono text-[clamp(1.4rem,4.2vw,2rem)] font-extralight">
            {WORDS.map((word) => (
              <span
                key={word}
                aria-hidden="true"
                className="invisible col-start-1 row-start-1 whitespace-nowrap"
              >
                {word}
              </span>
            ))}

            <span className="col-start-1 row-start-1 whitespace-nowrap">
              <SwappingText
                text={WORDS}
                direction="up"
                stagger={0.07}
                duration={2000}
                delay={1400}
              />
            </span>
          </span>
        </motion.div>
      </motion.div>
      <div //
        className={
          "flex w-full flex-row items-center justify-center lg:w-[40%] lg:flex-col"
        }
      >
        <div className="relative w-full md:flex md:justify-center lg:block">
          <motion.div
            className={"w-full max-w-[30rem] border-1 p-4"}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <img
              src="https://ucarecdn.com/2cf1a6ee-0cab-4015-9c0f-d2e262df7a2c/-/preview/1000x1000/"
              className="w-full"
              alt="Developer"
            />
          </motion.div>

          <motion.div
            className="absolute -bottom-8 left-1/2 z-10 w-[90%] max-w-[24rem] -translate-x-1/2 border-1 bg-card p-4 text-white"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: "easeOut", delay: 1.5 }}
          >
            <p className="font-mono text-sm font-extralight">
              "Any fool can write code that a computer can understand. Good
              programmers write code that humans can understand."
              <span className="whitespace-nowrap"> — Martin Fowler</span>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Hero
