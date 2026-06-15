import clsx from 'clsx'
import React from 'react'

// ── Base pulse wrapper ─────────────────────────────────────────────────────────
function Pulse({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={clsx('animate-pulse bg-navy-100 rounded-lg', className)}
    style={style}
     />
  )
}

// ── Product card skeleton ──────────────────────────────────────────────────────
export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-card">
      <Pulse className="h-44 rounded-none" />
      <div className="p-5 space-y-3">
        <Pulse className="h-4 w-3/4" />
        <Pulse className="h-3 w-full" />
        <Pulse className="h-3 w-2/3" />
        <div className="flex gap-2 pt-1">
          <Pulse className="h-5 w-16 rounded-full" />
          <Pulse className="h-5 w-20 rounded-full" />
        </div>
        <div className="flex items-center justify-between pt-2">
          <Pulse className="h-6 w-24" />
          <Pulse className="h-9 w-20 rounded-xl" />
        </div>
      </div>
    </div>
  )
}

// ── Project card skeleton ──────────────────────────────────────────────────────
export function ProjectCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-card">
      <Pulse className="h-48 rounded-none" />
      <div className="p-5 space-y-3">
        <Pulse className="h-5 w-2/3" />
        <Pulse className="h-3 w-full" />
        <Pulse className="h-3 w-3/4" />
        <div className="flex gap-2 pt-1">
          <Pulse className="h-5 w-14 rounded-full" />
          <Pulse className="h-5 w-18 rounded-full" />
          <Pulse className="h-5 w-12 rounded-full" />
        </div>
        <Pulse className="h-4 w-32 mt-1" />
      </div>
    </div>
  )
}

// ── Hero section skeleton ──────────────────────────────────────────────────────
export function HeroSkeleton() {
  return (
    <div className="bg-hero-gradient min-h-[80vh] flex items-center px-6 pt-16">
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center py-20">
        <div className="space-y-4">
          <Pulse className="h-3 w-32 rounded-full bg-gold-500/20" />
          <Pulse className="h-12 w-4/5 bg-white/10" />
          <Pulse className="h-10 w-3/5 bg-white/10" />
          <Pulse className="h-4 w-full bg-white/10" />
          <Pulse className="h-4 w-2/3 bg-white/10" />
          <div className="flex gap-3 pt-2">
            <Pulse className="h-12 w-36 rounded-xl bg-gold-500/20" />
            <Pulse className="h-12 w-32 rounded-xl bg-white/10" />
          </div>
          <div className="flex gap-2 pt-2">
            {[...Array(6)].map((_, i) => (
              <Pulse key={i} className="h-6 w-16 rounded-full bg-gold-500/15" />
            ))}
          </div>
        </div>
        <div className="flex justify-center">
          <Pulse className="w-56 h-56 rounded-full bg-gold-500/20" />
        </div>
      </div>
    </div>
  )
}

// ── Generic grid skeleton — pass count ────────────────────────────────────────
export function GridSkeleton({
  count = 6,
  CardComponent = ProjectCardSkeleton,
  cols = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
}: {
  count?: number
  CardComponent?: React.ComponentType
  cols?: string
}) {
  return (
    <div className={`grid ${cols} gap-6`}>
      {[...Array(count)].map((_, i) => (
        <CardComponent key={i} />
      ))}
    </div>
  )
}

// ── Inline text skeleton ───────────────────────────────────────────────────────
export function TextSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2">
      {[...Array(lines)].map((_, i) => (
        <Pulse
          key={i}
          className="h-4"
          style={{ width: i === lines - 1 ? '60%' : '100%' }}
        />
      ))}
    </div>
  )
}
