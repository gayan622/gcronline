'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ExternalLink, Search } from 'lucide-react'
import { blogApi } from '@/lib/api'

interface Project {
  id: number
  title: string
  slug: string
  short_description: string
  description: string
  screenshot: string
  live_url: string
  technologies: string[]
  category: string
  gradient: string
  emoji: string
}

// Fallback static data while API is not connected
const STATIC_PROJECTS: Project[] = [
  { id: 1, slug: 'studyadvisor-erp', title: 'StudyAdvisor ERP', short_description: 'Full ERP for student management with mobile app.', description: '', screenshot: '', live_url: 'https://studyadvisor.lk', technologies: ['Laravel', 'MySQL', 'Java', 'Android'], category: 'ERP System', gradient: 'from-violet-600 to-indigo-600', emoji: '🎓' },
  { id: 2, slug: 'ceynet-portal', title: 'CeyNet Web Portal', short_description: 'Corporate portal with CMS, ticketing, and client dashboard.', description: '', screenshot: '', live_url: '', technologies: ['PHP', 'jQuery', 'MySQL', 'Bootstrap'], category: 'Web Portal', gradient: 'from-pink-500 to-rose-500', emoji: '🌐' },
  { id: 3, slug: 'student-mobile-app', title: 'Student Tracker App', short_description: 'Android app for attendance, notifications, and progress tracking.', description: '', screenshot: '', live_url: '', technologies: ['Android', 'Java', 'REST API', 'SQLite'], category: 'Mobile App', gradient: 'from-cyan-500 to-sky-600', emoji: '📱' },
  { id: 4, slug: 'ecommerce-platform', title: 'E-Commerce Platform', short_description: 'Full shop with cart, coupons, and PayHere checkout.', description: '', screenshot: '', live_url: '', technologies: ['Next.js', 'Laravel', 'PayHere', 'MySQL'], category: 'E-Commerce', gradient: 'from-emerald-500 to-teal-600', emoji: '🛒' },
  { id: 5, slug: 'school-management', title: 'School Management System', short_description: 'Multi-branch school admin with teacher and student portals.', description: '', screenshot: '', live_url: '', technologies: ['Laravel', 'Vue.js', 'MySQL'], category: 'ERP System', gradient: 'from-amber-500 to-orange-500', emoji: '🏫' },
  { id: 6, slug: 'real-estate-portal', title: 'Real Estate Listings', short_description: 'Property listing portal with search, filters, and agent CRM.', description: '', screenshot: '', live_url: '', technologies: ['Next.js', 'Laravel', 'MySQL', 'Google Maps'], category: 'Web Portal', gradient: 'from-blue-500 to-indigo-500', emoji: '🏠' },
]

const ALL_CATEGORIES = ['All', ...Array.from(new Set(STATIC_PROJECTS.map(p => p.category)))]

export default function BlogPage() {
  const [projects, setProjects]   = useState<Project[]>(STATIC_PROJECTS)
  const [category, setCategory]   = useState('All')
  const [search, setSearch]       = useState('')
  const [loading, setLoading]     = useState(false)

  // Then update your useEffect to remove the synchronous call:
useEffect(() => {
  // Removed: setLoading(true) <- This was the cause
  blogApi.getAll()
    .then((data: any) => { 
      if (data?.data?.length) setProjects(data.data) 
    })
    .catch(() => {/* fallback is already in state */})
    .finally(() => setLoading(false))
}, [])

  const filtered = projects.filter(p => {
    const matchCat = category === 'All' || p.category === category
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.short_description.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="pt-16 min-h-screen bg-[#0f1b2d]  text-black/80">
      {/* Hero */}
      <div className="bg-hero-gradient py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-medium text-gold-500 uppercase tracking-widest mb-3">Portfolio</p>
          <h1 className="font-display text-5xl font-bold text-white mb-4">Project Showcase</h1>
          <div className="gold-divider" />
          <p className="text-slate-DEFAULT max-w-xl">
            Detailed case studies with screenshots, technologies used, and implementation notes.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-muted" />
            <input
              type="text"
              placeholder="Search projects…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field pl-9"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {ALL_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  category === cat
                    ? 'bg-gold-500 text-navy-900'
                    : 'bg-white text-slate-muted border border-navy-50 hover:border-gold-300/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse">
                <div className="h-48 bg-navy-100" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-navy-100 rounded w-3/4" />
                  <div className="h-3 bg-navy-50 rounded w-full" />
                  <div className="h-3 bg-navy-50 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(project => (
              <div key={project.id} className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col">
                <div className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
                  {project.screenshot ? (
                    <Image 
                    src={project.screenshot.startsWith('http') ? project.screenshot : `/${project.screenshot}`}
                     alt={project.title} fill 
                     className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <span className="text-6xl select-none">{project.emoji}</span>
                  )}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/30 text-white text-[11px] font-medium backdrop-blur-sm">
                    {project.category}
                  </span>
                  {project.live_url && (
                    <a href={project.live_url} target="_blank" rel="noopener noreferrer"
                      className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors">
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h2 className="font-display text-xl font-bold text-navy-900 mb-2">{project.title}</h2>
                  <p className="text-sm text-slate-muted leading-relaxed mb-4 flex-1">{project.short_description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.map(t => <span key={t} className="tech-badge">{t}</span>)}
                  </div>
                  <Link href={`/blog/${project.slug}`} className="inline-flex items-center gap-1.5 text-gold-600 text-sm font-medium hover:gap-3 transition-all">
                    More details <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {filtered.length === 0 && !loading && (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-slate-muted">No projects match your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}
