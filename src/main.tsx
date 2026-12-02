import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { TooltipProvider } from "@/components/ui/tooltip"
import TopbarComponent from "@/components/layout/topbar-component.tsx"
import FooterComponent from "./components/layout/footer-component.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <TooltipProvider>
        <TopbarComponent />
        <App />
        <FooterComponent />
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>
)
