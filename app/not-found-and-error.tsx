// src/app/not-found.tsx  — Custom 404 page
import Link from 'next/link'
import { ArrowLeft, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="pt-16 min-h-screen bg-hero-gradient flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        {/* Large 404 */}
        <div className="relative mb-8">
          <p className="font-display text-[160px] font-bold leading-none text-gold-500/10 select-none">
            404
          </p>
          <p className="absolute inset-0 flex items-center justify-center font-display text-7xl font-bold text-gold-400">
            404
          </p>
        </div>

        <h1 className="font-display text-3xl font-bold text-white mb-3">
          Page not found
        </h1>
        <p className="text-slate-DEFAULT mb-8 leading-relaxed">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/" className="btn-primary">
            <Home size={15} /> Go home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn-secondary"
          >
            <ArrowLeft size={15} /> Go back
          </button>
        </div>

        {/* Quick nav */}
        <div className="mt-10 border-t border-white/10 pt-8">
          <p className="text-xs font-medium text-slate-muted uppercase tracking-widest mb-4">
            You might be looking for
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              { href: '/blog',    label: 'Projects' },
              { href: '/shop',    label: 'Shop' },
              { href: '/about',   label: 'About' },
              { href: '/contact', label: 'Contact' },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-DEFAULT text-sm hover:text-gold-300 hover:border-gold-500/30 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

