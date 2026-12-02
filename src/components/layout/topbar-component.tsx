import { useState } from "react"
import { motion, type Variants } from "motion/react"
import GhostButton from "../default/button/ghost-button"
import { Menu, X } from "lucide-react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"

const TopbarComponent = () => {
  const [open, setOpen] = useState(false)

  const menuListVariants: Variants = {
    closed: {},
    open: {
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.15,
      },
    },
  }

  const menuItemVariants: Variants = {
    closed: { opacity: 0, y: 24 },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  }

  const menuNav = [
    { label: "ABOUT", target: "about" },
    { label: "SKILLS", target: "skills" },
    { label: "EXPERIENCE", target: "experience" },
    { label: "PROJECTS", target: "projects" },
    { label: "CONTACTS", target: "contacts" },
  ]

  const scrollToSection = (id: string) => {
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }

    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <>
      <nav
        className={
          "fixed top-0 z-50 flex w-full justify-center border-b-1 bg-background/60 px-2 backdrop-blur-lg md:px-28"
        }
      >
        <div className={"flex h-14 w-full items-center justify-between py-2"}>
          <a
            className={"flex items-center gap-2"}
            href={`#hero`}
            onClick={(event) => {
              event.preventDefault()
              scrollToSection("hero")
            }}
          >
            <img
              src="https://ucarecdn.com/797bbf2b-71b1-4687-ad21-24b3311dfb1c/-/scale_crop/300x300/"
              alt=""
              width={"28px"}
            />
            <span className={"text-lg font-light"}>danfeb.</span>
          </a>
          <ul
            className={
              "hidden items-center gap-6 font-mono text-xs font-extralight text-muted-foreground md:flex"
            }
          >
            {menuNav.map((item) => (
              <motion.li //
                key={item.target}
                className={"cursor-pointer"}
                whileHover={{
                  color: "var(--foreground)",
                }}
                transition={{
                  duration: 0.2,
                  ease: "linear",
                }}
              >
                <a
                  href={`#${item.target}`}
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToSection(item.target)
                  }}
                  className={"flex gap-0.5"}
                >
                  <span>/</span>
                  {item.label}
                </a>
              </motion.li>
            ))}
          </ul>
          <div className={"flex md:hidden"}>
            <GhostButton //
              icon={<Menu className={"size-6"} />}
              className={"p-3"}
              onClick={() => setOpen(true)}
            />
          </div>
        </div>
      </nav>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className={"flex flex-col bg-background"}>
          <div className={"flex h-14 items-center justify-between px-2"}>
            <DialogTitle className={"text-lg font-light"}></DialogTitle>
            <DialogClose
              aria-label="Close menu"
              className={"p-3 text-muted-foreground hover:text-foreground"}
            >
              <X className={"size-6"} />
            </DialogClose>
          </div>
          <motion.ul
            variants={menuListVariants}
            initial="closed"
            animate={open ? "open" : "closed"}
            className={
              "flex flex-1 flex-col gap-8 px-4 font-mono text-2xl font-extralight"
            }
          >
            {menuNav.map((item) => (
              <motion.li key={item.target} variants={menuItemVariants}>
                <a
                  href={`#${item.target}`}
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToSection(item.target)
                    setOpen(false)
                  }}
                  className={"flex gap-1"}
                >
                  <span className={"text-muted-foreground"}>/</span>
                  {item.label}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default TopbarComponent
