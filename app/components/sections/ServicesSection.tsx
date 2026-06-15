'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'
import { Globe, Smartphone, Database, Palette, Server, BarChart3 } from 'lucide-react'

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Full-stack web applications with Next.js frontend and Laravel backend. Responsive, fast, and SEO-optimised.',
    color: 'text-blue-500',
    bg: 'bg-blue-500/8',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'User-centred interface design focused on clarity, usability, and visual appeal. Figma to production.',
    color: 'text-pink-500',
    bg: 'bg-pink-500/8',
  },
  {
    icon: Smartphone,
    title: 'Android Development',
    description: 'Native Android apps using Java and Android Studio, integrated with REST APIs and backend services.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/8',
  },
  {
    icon: Database,
    title: 'Backend & APIs',
    description: 'Scalable REST APIs, database architecture, and business logic with Laravel and MySQL.',
    color: 'text-violet-500',
    bg: 'bg-violet-500/8',
  },
  {
    icon: Server,
    title: 'ERP Systems',
    description: 'Custom ERP solutions for student management, inventory, HR, and reporting workflows.',
    color: 'text-amber-500',
    bg: 'bg-amber-500/8',
  },
  {
    icon: BarChart3,
    title: 'E-Commerce',
    description: 'Online stores with product management, cart, coupons, and payment gateway integration.',
    color: 'text-cyan-500',
    bg: 'bg-cyan-500/8',
  },
]

export default function ServicesSection() {
  const ref = useScrollReveal()

  return (
    <section className="py-20 bg-white" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="max-w-6xl mx-auto px-6  text-black/80">
        <div className="reveal mb-12">
          <p className="text-xs font-medium text-gold-600 uppercase tracking-widest mb-2">
            What I do
          </p>
          <h2 className="font-display text-4xl font-bold text-navy-900 mb-3 ">
            Services
          </h2>
          <div className="gold-divider" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="reveal p-6 rounded-2xl border border-navy-50 hover:border-gold-300/30 hover:shadow-card transition-all duration-300 group  text-black/80"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className={`w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <s.icon size={20} className={s.color} />
              </div>
              <h3 className="font-display text-lg font-bold text-navy-900 mb-2">{s.title}</h3>
              <p className="text-sm text-slate-muted leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
