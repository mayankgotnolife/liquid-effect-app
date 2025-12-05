"use client"

import { useEffect, useRef } from "react"

export function LiquidEffectAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const appRef = useRef<any>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    // Load the script dynamically
    const script = document.createElement("script")
    script.type = "module"
    script.textContent = `
import LiquidBackground from 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.22/build/backgrounds/liquid1.min.js';

const canvas = document.getElementById('liquid-canvas');

if (canvas) {
  const app = LiquidBackground(canvas);

  // Use a known Unsplash image that exists
  app.loadImage('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80');

  app.liquidPlane.material.metalness = 0.75;
  app.liquidPlane.material.roughness = 0.25;
  app.liquidPlane.uniforms.displacementScale.value = 5;
  app.setRain(false);

  window.__liquidApp = app;
}
`

    document.body.appendChild(script)

    return () => {
      if (window.__liquidApp && typeof window.__liquidApp.dispose === "function") {
        window.__liquidApp.dispose()
      }

      document.body.removeChild(script)
    }
  }, [])

  return (
    <div
      className="fixed inset-0 m-0 h-full w-full touch-none overflow-hidden"
      style={{ fontFamily: '"Montserrat", serif' }}
    >
      <canvas
        ref={canvasRef}
        id="liquid-canvas"
        className="fixed inset-0 h-full w-full"
      />
    </div>
  )
}

declare global {
  interface Window {
    __liquidApp?: any
  }
}


