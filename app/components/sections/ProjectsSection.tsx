'use client'

import { useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { useScrollReveal } from '@/hooks/useScrollReveal'

// ─── Types ────────────────────────────────────────────────────────────────────

interface Project {
  id: number
  title: string
  slug: string
  description: string
  screenshot: string   // URL or placeholder
  liveUrl?: string
  technologies: string[]
  category: string
  gradient: string     // Tailwind gradient classes (fallback when no screenshot)
  emoji: string
}

// ─── Static featured projects (replace with API call in production) ────────────

const FEATURED: Project[] = [
  {
    id: 1,
    slug: 'studyadvisor-erp',
    title: 'StudyAdvisor ERP',
    description:
      'Full ERP system for managing students, consultants, and university enrolments across Sri Lanka.',
    screenshot: '',
    liveUrl: 'https://studyadvisor.lk',
    technologies: ['Laravel', 'MySQL', 'Java', 'Android'],
    category: 'ERP System',
    gradient: 'from-violet-600 to-indigo-600',
    emoji: '🎓',
  },
  {
    id: 2,
    slug: 'ceynet-portal',
    title: 'CeyNet Web Portal',
    description:
      'Corporate web portal with CMS, ticketing, and client dashboard for a software company.',
    screenshot: '',
    liveUrl: '',
    technologies: ['PHP', 'jQuery', 'MySQL', 'Bootstrap'],
    category: 'Web Portal',
    gradient: 'from-pink-500 to-rose-500',
    emoji: '🌐',
  },
  {
    id: 3,
    slug: 'student-mobile-app',
    title: 'Student Tracker App',
    description:
      'Android app for attendance tracking, notifications, and student progress reporting.',
    screenshot: '',
    liveUrl: '',
    technologies: ['Android', 'Java', 'REST API', 'SQLite'],
    category: 'Mobile App',
    gradient: 'from-cyan-500 to-sky-600',
    emoji: '📱',
  },
  {
    id: 4,
    slug: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description:
      'Full-featured shop with cart, coupon engine, PayHere checkout, and admin panel.',
    screenshot: '',
    liveUrl: '',
    technologies: ['Next.js', 'Laravel', 'PayHere', 'MySQL'],
    category: 'E-Commerce',
    gradient: 'from-emerald-500 to-teal-600',
    emoji: '🛒',
  },
]

// ─── Card Component ───────────────────────────────────────────────────────────

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <div
      className="reveal group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col  text-black/80"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Screenshot / placeholder */}
      <div
        className={`relative h-44 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}
      >
        {project.screenshot ? (
          <Image
            src={project.screenshot}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <span className="text-5xl select-none">{project.emoji}</span>
        )}

        {/* Category pill */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/30 text-white text-[11px] font-medium backdrop-blur-sm">
          {project.category}
        </span>

        {/* Live link */}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
          >
            <ExternalLink size={13} />
          </a>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-lg font-bold text-navy-900 mb-2  text-black/80">
          {project.title}
        </h3>
        <p className="text-sm text-slate-muted leading-relaxed mb-4 flex-1  text-black/80">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-4  text-black/80">
          {project.technologies.map((t) => (
            <span key={t} className="tech-badge">
              {t}
            </span>
          ))}
        </div>

        <Link
          href={`/blog/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-gold-600 text-sm font-medium hover:gap-3 transition-all  text-black/80"
        >
          View case study <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function ProjectsSection() {
  const ref = useScrollReveal()

  return (
    <section className="py-20 bg-[#f5f7fa]" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="max-w-6xl mx-auto px-6  text-black/80">
        {/* Header */}
        <div className="reveal mb-12">
          <p className="text-xs font-medium text-gold-600 uppercase tracking-widest mb-2">
            Portfolio
          </p>
          <h2 className="font-display text-4xl font-bold text-navy-900 mb-3">
            Featured Projects
          </h2>
          <div className="gold-divider" />
          <p className="text-slate-muted max-w-xl">
            A selection of web applications, mobile apps, and digital solutions built over 15+ years.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="reveal text-center mt-12">
          <Link href="/blog" className="btn-primary">
            See All Projects <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
