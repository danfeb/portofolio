import "./App.css"
import Hero from "@/section/Hero.tsx"
import Divider from "@/components/ui/divider.tsx"
import About from "@/section/About.tsx"
import Education from "@/section/Education.tsx"
import Skill from "@/section/Skill.tsx"
import Experience from "./section/Experience"
import Projects from "./section/Projects"

function App() {
  return (
    <div>
      <Hero />
      <Divider />
      <About />
      <Divider />
      <Education />
      <Divider />
      <Skill />
      <Divider />
      <Experience />
      <Divider />
      <Projects />
      <Divider />
    </div>
  )
}

export default App
