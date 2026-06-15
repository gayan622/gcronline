// src/app/shop/loading.tsx  — Shop-specific skeleton
import { GridSkeleton, ProductCardSkeleton } from '@/components/ui/Skeletons'

export default function ShopLoading() {
  return (
    <div className="pt-16 min-h-screen bg-[#f5f7fa]">
      <div className="bg-hero-gradient py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="h-3 w-32 rounded-full bg-gold-500/20 mb-3 animate-pulse" />
          <div className="h-12 w-40 bg-white/10 rounded-xl animate-pulse" />
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <GridSkeleton count={6} CardComponent={ProductCardSkeleton} />
      </div>
    </div>
  )
}


