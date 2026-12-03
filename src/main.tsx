import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ReactLenis } from "lenis/react"
import "lenis/dist/lenis.css"

import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { TooltipProvider } from "@/components/ui/tooltip"
import TopbarComponent from "@/components/layout/topbar-component.tsx"
import FooterComponent from "./components/layout/footer-component.tsx"

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: !prefersReducedMotion,
        syncTouch: false,
      }}
    >
      <ThemeProvider>
        <TooltipProvider>
          <TopbarComponent />
          <App />
          <FooterComponent />
        </TooltipProvider>
      </ThemeProvider>
    </ReactLenis>
  </StrictMode>
)
