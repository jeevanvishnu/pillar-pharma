import { useRef } from 'react'
import type { ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { feature } from 'topojson-client'
import type { Topology, GeometryCollection } from 'topojson-specification'
import type { MultiPolygon, Polygon, Position } from 'geojson'
import worldLand from 'world-atlas/land-110m.json'

gsap.registerPlugin(ScrollTrigger)

type CalloutIconKey = 'distribution' | 'regulatory' | 'access'

interface GlobalCallout {
  readonly title: string
  readonly description: string
  readonly icon: CalloutIconKey
  readonly positionClass: string
  readonly align: 'left' | 'right'
}

const GLOBAL_CALLOUTS: readonly GlobalCallout[] = [
  {
    title: 'Cold-Chain Distribution',
    description:
      'Temperature-controlled logistics delivering sterile formulations across 30+ countries.',
    icon: 'distribution',
    positionClass: 'lg:top-6 lg:left-0',
    align: 'left',
  },
  {
    title: 'Regulatory Partnerships',
    description:
      'Collaborating with regional health authorities and hospital networks worldwide.',
    icon: 'regulatory',
    positionClass: 'lg:top-[265px] lg:left-0',
    align: 'left',
  },
  {
    title: 'Clinical Supply Access',
    description:
      'Ensuring uninterrupted availability of essential medicines for 10M+ patients.',
    icon: 'access',
    positionClass: 'lg:top-[175px] lg:right-0',
    align: 'right',
  },
] as const

const CALLOUT_ICONS: Record<CalloutIconKey, ReactNode> = {
  distribution: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18" />
    </svg>
  ),
  regulatory: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3l7 3v5c0 4.8-3 8.8-7 10-4-1.2-7-5.2-7-10V6l7-3z" />
      <path d="M9.5 12l1.8 1.8 3.4-3.6" />
    </svg>
  ),
  access: (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  ),
}

interface BoundingRing {
  readonly outer: readonly Position[]
  readonly holes: readonly (readonly Position[])[]
  readonly minLon: number
  readonly maxLon: number
  readonly minLat: number
  readonly maxLat: number
}

function buildLandRings(): readonly BoundingRing[] {
  const topology = worldLand as unknown as Topology<{
    land: GeometryCollection
  }>
  const geo = feature(topology, topology.objects.land)
  const rings: BoundingRing[] = []

  const addPolygonCoords = (coords: readonly (readonly Position[])[]) => {
    if (coords.length === 0) return
    const outer = coords[0]
    let minLon = Infinity
    let maxLon = -Infinity
    let minLat = Infinity
    let maxLat = -Infinity

    for (const [lon, lat] of outer) {
      if (lon < minLon) minLon = lon
      if (lon > maxLon) maxLon = lon
      if (lat < minLat) minLat = lat
      if (lat > maxLat) maxLat = lat
    }

    rings.push({
      outer,
      holes: coords.slice(1),
      minLon,
      maxLon,
      minLat,
      maxLat,
    })
  }

  for (const feat of geo.features) {
    const geom = feat.geometry
    if (geom.type === 'Polygon') {
      addPolygonCoords((geom as Polygon).coordinates)
    } else if (geom.type === 'MultiPolygon') {
      for (const poly of (geom as MultiPolygon).coordinates) {
        addPolygonCoords(poly)
      }
    }
  }

  return rings
}

function pointInRing(
  lon: number,
  lat: number,
  ring: readonly Position[]
): boolean {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi
    if (intersect) inside = !inside
  }
  return inside
}

function isLandPoint(
  lon: number,
  lat: number,
  rings: readonly BoundingRing[]
): boolean {
  for (const poly of rings) {
    if (
      lon < poly.minLon ||
      lon > poly.maxLon ||
      lat < poly.minLat ||
      lat > poly.maxLat
    ) {
      continue
    }
    if (!pointInRing(lon, lat, poly.outer)) continue
    let inHole = false
    for (const hole of poly.holes) {
      if (pointInRing(lon, lat, hole)) {
        inHole = true
        break
      }
    }
    if (!inHole) return true
  }
  return false
}

const LAND_DOTS: readonly { readonly lon: number; readonly lat: number }[] =
  (() => {
    const rings = buildLandRings()
    const dots: { lon: number; lat: number }[] = []
    const latStep = 1.65

    for (let lat = -58; lat <= 82; lat += latStep) {
      const cosLat = Math.max(0.24, Math.cos((lat * Math.PI) / 180))
      const lonStep = latStep / cosLat
      for (let lon = -180; lon < 180; lon += lonStep) {
        if (isLandPoint(lon, lat, rings)) {
          dots.push({ lon, lat })
        }
      }
    }

    return dots
  })()

const DEG_TO_RAD = Math.PI / 180
const TILT_RAD = 22 * DEG_TO_RAD
const COS_TILT = Math.cos(TILT_RAD)
const SIN_TILT = Math.sin(TILT_RAD)

function projectSpherePoint(
  lonDeg: number,
  latDeg: number,
  rotationRad: number,
  radius: number,
  cx: number,
  cy: number
) {
  const lambda = lonDeg * DEG_TO_RAD + rotationRad
  const phi = latDeg * DEG_TO_RAD

  const cosPhi = Math.cos(phi)
  const x0 = cosPhi * Math.sin(lambda)
  const y0 = Math.sin(phi)
  const z0 = cosPhi * Math.cos(lambda)

  const y1 = y0 * COS_TILT - z0 * SIN_TILT
  const z1 = y0 * SIN_TILT + z0 * COS_TILT

  return {
    x: cx + x0 * radius,
    y: cy - y1 * radius,
    z: z1,
  }
}

/**
 * Global Presence section matching the editorial dotted-globe layout,
 * rendered with geographically accurate blue dotted continents and GSAP motion.
 */
export function GlobalPresenceSection() {
  const containerRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useGSAP(
    () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches

      let width = 0
      let height = 0
      let dpr = 1

      const resizeCanvas = () => {
        const rect = canvas.getBoundingClientRect()
        dpr = Math.min(window.devicePixelRatio || 1, 2)
        width = rect.width
        height = rect.height
        canvas.width = Math.max(1, Math.floor(width * dpr))
        canvas.height = Math.max(1, Math.floor(height * dpr))
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      }

      resizeCanvas()

      const resizeObserver = new ResizeObserver(resizeCanvas)
      resizeObserver.observe(canvas)

      let rotationRad = -0.08

      const drawGlobe = () => {
        if (width === 0 || height === 0) return

        ctx.clearRect(0, 0, width, height)

        const isCompact = width < 640
        const radius = isCompact
          ? Math.min(width * 0.46, height * 0.78)
          : Math.min(width * 0.295, height * 0.64, 345)
        const cx = width / 2
        const cy = isCompact ? height * 0.88 : height * 0.73

        // Subtle sphere fill for clinical depth
        const sphereBg = ctx.createRadialGradient(
          cx - radius * 0.25,
          cy - radius * 0.35,
          radius * 0.1,
          cx,
          cy,
          radius
        )
        sphereBg.addColorStop(0, 'rgba(239, 246, 255, 0.55)')
        sphereBg.addColorStop(1, 'rgba(255, 255, 255, 0.1)')
        ctx.beginPath()
        ctx.arc(cx, cy, radius, 0, Math.PI * 2)
        ctx.fillStyle = sphereBg
        ctx.fill()

        // Outer globe rim
        ctx.beginPath()
        ctx.arc(cx, cy, radius, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.14)'
        ctx.lineWidth = 1.1
        ctx.stroke()

        // Dense geographically accurate blue continent dots
        for (const dot of LAND_DOTS) {
          const p = projectSpherePoint(
            dot.lon,
            dot.lat,
            rotationRad,
            radius,
            cx,
            cy
          )
          if (p.z <= 0) continue

          const alpha = 0.22 + p.z * 0.56
          const dotRadius = isCompact ? 0.95 + p.z * 0.45 : 1.05 + p.z * 0.6

          ctx.beginPath()
          ctx.arc(p.x, p.y, dotRadius, 0, Math.PI * 2)
          ctx.fillStyle =
            p.z > 0.58
              ? `rgba(29, 78, 216, ${alpha.toFixed(2)})`
              : `rgba(59, 130, 246, ${alpha.toFixed(2)})`
          ctx.fill()
        }
      }

      drawGlobe()

      const tick = (_t: number, deltaTime: number) => {
        const dt = deltaTime * 0.001
        rotationRad += dt * 0.08
        drawGlobe()
      }

      if (!prefersReducedMotion) {
        gsap.ticker.add(tick)

        gsap.from('.global-header-anim', {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            once: true,
          },
        })

        gsap.from('.global-callout', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.16,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.global-stage',
            start: 'top 76%',
            once: true,
          },
        })

        gsap.fromTo(
          '.global-leader-path',
          { strokeDashoffset: 420 },
          {
            strokeDashoffset: 0,
            duration: 1.1,
            stagger: 0.18,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.global-stage',
              start: 'top 72%',
              once: true,
            },
          }
        )
      }

      return () => {
        gsap.ticker.remove(tick)
        resizeObserver.disconnect()
      }
    },
    { scope: containerRef }
  )

  return (
    <section
      ref={containerRef}
      className="overflow-hidden border-t border-slate-100 bg-white pt-20 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="global-header-anim text-xs font-semibold tracking-wider text-[#03256C] uppercase">
            Our Global Presence
          </p>
          <h2 className="global-header-anim mt-2.5 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#1c2024] sm:text-4xl lg:text-[2.75rem]">
            Delivering trusted care.
            <br />
            Across every border.
          </h2>
          <p className="global-header-anim mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-500 sm:text-[15px]">
            Our WHO-GMP certified supply network connects precision
            pharmaceutical manufacturing with hospitals and patients worldwide.
          </p>
        </div>

        {/* Globe & Floating Callouts Stage */}
        <div className="global-stage relative mx-auto mt-10 max-w-[1280px] lg:mt-14 lg:h-[580px]">
          {/* Rotating Dotted Globe Canvas */}
          <div className="relative mx-auto h-[320px] w-full sm:h-[400px] lg:h-full">
            <canvas
              ref={canvasRef}
              aria-label="Animated 3D dotted globe showing Philler Pharmaceutical global supply network"
              className="h-full w-full"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white via-white/85 to-transparent"
            />
          </div>

          {/* 3 Callout Cards with Angled Leader Lines */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:mt-0 lg:block">
            {GLOBAL_CALLOUTS.map((callout) => (
              <div
                key={callout.title}
                className={`global-callout rounded-xl border border-slate-100 bg-white/95 p-4 lg:absolute lg:w-[270px] lg:border-0 lg:bg-transparent lg:p-0 ${callout.positionClass}`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-[#EBF4FF] text-[#03256C]">
                    {CALLOUT_ICONS[callout.icon]}
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-[#1c2024] sm:text-[15px]">
                      {callout.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      {callout.description}
                    </p>
                  </div>
                </div>

                {/* Desktop angled SVG leader line matching reference geometry */}
                {callout.align === 'left' ? (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 340 96"
                    fill="none"
                    className="pointer-events-none mt-2 hidden h-24 w-[340px] overflow-visible lg:block"
                  >
                    <path
                      d="M0 4 H245 L330 88"
                      stroke="#94A3B8"
                      strokeWidth="1"
                      strokeDasharray="420"
                      className="global-leader-path"
                    />
                    <circle cx="330" cy="88" r="2.6" fill="#03256C" />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 340 96"
                    fill="none"
                    className="pointer-events-none mt-2 hidden h-24 w-[340px] -translate-x-[70px] overflow-visible lg:block"
                  >
                    <path
                      d="M340 4 H95 L10 88"
                      stroke="#94A3B8"
                      strokeWidth="1"
                      strokeDasharray="420"
                      className="global-leader-path"
                    />
                    <circle cx="10" cy="88" r="2.6" fill="#03256C" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
