import { useEffect, useRef, useCallback } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: 'white' | 'orange'
  opacity: number
  fadeDirection: 'in' | 'out'
  fadeSpeed: number
  connections: number[]
}

type AnimatedBackgroundProps = {
  particleCount?: number
  connectionDistance?: number
  orangeRatio?: number
}

export function AnimatedBackground({
  particleCount = 80,
  connectionDistance = 150,
  orangeRatio = 0.3,
}: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number>(0)
  const particlesRef = useRef<Particle[]>([])

  const createParticle = useCallback(
    (canvas: HTMLCanvasElement): Particle => {
      const isOrange = Math.random() < orangeRatio
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        color: isOrange ? 'orange' : 'white',
        opacity: Math.random(),
        fadeDirection: Math.random() > 0.5 ? 'in' : 'out',
        fadeSpeed: Math.random() * 0.02 + 0.005,
        connections: [],
      }
    },
    [orangeRatio]
  )

  const initParticles = useCallback(
    (canvas: HTMLCanvasElement) => {
      particlesRef.current = Array.from({ length: particleCount }, () =>
        createParticle(canvas)
      )
    },
    [particleCount, createParticle]
  )

  const updateParticle = useCallback(
    (particle: Particle, canvas: HTMLCanvasElement) => {
      // Update position
      particle.x += particle.vx
      particle.y += particle.vy

      // Bounce off edges
      if (particle.x < 0 || particle.x > canvas.width) {
        particle.vx *= -1
        particle.x = Math.max(0, Math.min(canvas.width, particle.x))
      }
      if (particle.y < 0 || particle.y > canvas.height) {
        particle.vy *= -1
        particle.y = Math.max(0, Math.min(canvas.height, particle.y))
      }

      // Fade in/out effect
      if (particle.fadeDirection === 'in') {
        particle.opacity += particle.fadeSpeed
        if (particle.opacity >= 1) {
          particle.opacity = 1
          particle.fadeDirection = 'out'
        }
      } else {
        particle.opacity -= particle.fadeSpeed
        if (particle.opacity <= 0.1) {
          particle.opacity = 0.1
          particle.fadeDirection = 'in'
        }
      }
    },
    []
  )

  const drawParticle = useCallback(
    (ctx: CanvasRenderingContext2D, particle: Particle) => {
      const colorValue =
        particle.color === 'orange'
          ? `rgba(255, 107, 53, ${particle.opacity})`
          : `rgba(255, 255, 255, ${particle.opacity * 0.8})`

      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
      ctx.fillStyle = colorValue
      ctx.fill()

      // Add glow effect for orange particles
      if (particle.color === 'orange' && particle.opacity > 0.5) {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius * 3, 0, Math.PI * 2)
        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.radius * 3
        )
        gradient.addColorStop(0, `rgba(255, 107, 53, ${particle.opacity * 0.3})`)
        gradient.addColorStop(1, 'rgba(255, 107, 53, 0)')
        ctx.fillStyle = gradient
        ctx.fill()
      }
    },
    []
  )

  const drawConnections = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      particles: Particle[],
      maxDistance: number
    ) => {
      for (let i = 0; i < particles.length; i++) {
        const particleA = particles[i]
        if (!particleA) continue

        for (let j = i + 1; j < particles.length; j++) {
          const particleB = particles[j]
          if (!particleB) continue

          const dx = particleA.x - particleB.x
          const dy = particleA.y - particleB.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.3
            const isOrangeConnection =
              particleA.color === 'orange' || particleB.color === 'orange'

            ctx.beginPath()
            ctx.moveTo(particleA.x, particleA.y)
            ctx.lineTo(particleB.x, particleB.y)
            ctx.strokeStyle = isOrangeConnection
              ? `rgba(255, 107, 53, ${opacity})`
              : `rgba(255, 255, 255, ${opacity * 0.5})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
    },
    []
  )

  const animate = useCallback(
    (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw grid pattern (subtle)
      drawGrid(ctx, canvas)

      // Update and draw particles
      particlesRef.current.forEach((particle) => {
        updateParticle(particle, canvas)
        drawParticle(ctx, particle)
      })

      // Draw connections
      drawConnections(ctx, particlesRef.current, connectionDistance)

      animationFrameRef.current = requestAnimationFrame(() =>
        animate(ctx, canvas)
      )
    },
    [connectionDistance, updateParticle, drawParticle, drawConnections]
  )

  const drawGrid = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    const gridSize = 50
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)'
    ctx.lineWidth = 1

    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, canvas.height)
      ctx.stroke()
    }

    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(canvas.width, y)
      ctx.stroke()
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles(canvas)
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    animate(ctx, canvas)

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameRef.current)
    }
  }, [animate, initParticles])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0"
      aria-hidden="true"
    />
  )
}
