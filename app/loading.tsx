// src/app/loading.tsx  — Shown during page transitions / suspense
export default function Loading() {
  return (
    <div className="pt-16 min-h-screen bg-[#f5f7fa] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        {/* Spinner */}
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-2 border-gold-500/20" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-gold-500 animate-spin" />
        </div>
        <p className="text-sm text-slate-muted font-medium">Loading…</p>
      </div>
    </div>
  )
}
