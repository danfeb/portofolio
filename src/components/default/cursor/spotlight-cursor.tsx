import * as React from "react"
import type { SpotlightCursorProps } from "@/types/ComponentPropsInterfaces.ts"
import { cn } from "@/lib/utils.ts"

const DEFAULT_CONFIG = {
  radius: 200,
  brightness: 0.15,
  color: "#ffffff",
  smoothing: 0.15,
}

function hexToRgb(hex: string) {
  const bigint = parseInt(hex.slice(1), 16)
  const r = (bigint >> 16) & 255
  const g = (bigint >> 8) & 255
  const b = bigint & 255

  return `${r},${g},${b}`
}

const SpotlightCursor: React.FC<SpotlightCursorProps> = ({
  config,
  className,
}) => {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const { radius, brightness, color, smoothing } = {
      ...DEFAULT_CONFIG,
      ...config,
    }

    let animationFrameId = 0
    let targetX = -1000
    let targetY = -1000
    let currentX = -1000
    let currentY = -1000
    let hasPointer = false

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const handleMouseMove = (event: MouseEvent) => {
      targetX = event.clientX
      targetY = event.clientY

      if (!hasPointer) {
        currentX = targetX
        currentY = targetY
        hasPointer = true
      }
    }

    const handleMouseLeave = () => {
      hasPointer = false
    }

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      if (hasPointer) {
        currentX += (targetX - currentX) * smoothing
        currentY += (targetY - currentY) * smoothing

        const gradient = ctx.createRadialGradient(
          currentX,
          currentY,
          0,
          currentX,
          currentY,
          radius
        )
        const rgbColor = hexToRgb(color)
        gradient.addColorStop(0, `rgba(${rgbColor}, ${brightness})`)
        gradient.addColorStop(1, "rgba(0,0,0,0)")

        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, window.innerWidth, window.innerHeight)
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)
    window.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)
    animationFrameId = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      cancelAnimationFrame(animationFrameId)
    }
  }, [config])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-0 h-full w-full",
        className
      )}
    />
  )
}

export default SpotlightCursor
