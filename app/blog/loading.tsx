
// src/app/blog/loading.tsx  — Blog-specific skeleton
import { GridSkeleton, ProjectCardSkeleton } from '@/components/ui/Skeletons'

export default function BlogLoading() {
  return (
    <div className="pt-16 min-h-screen bg-[#f5f7fa]">
      <div className="bg-hero-gradient py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="h-3 w-24 rounded-full bg-gold-500/20 mb-3 animate-pulse" />
          <div className="h-12 w-64 bg-white/10 rounded-xl mb-4 animate-pulse" />
          <div className="h-4 w-80 bg-white/10 rounded animate-pulse" />
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <GridSkeleton count={6} CardComponent={ProjectCardSkeleton} />
      </div>
    </div>
  )
}
