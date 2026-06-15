import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ExternalLink, Calendar, Tag } from 'lucide-react'
import { blogApi } from '@/lib/api'

type Params = Promise<{ slug: string }>

// In production this fetches from Laravel API
async function getProject(slug: string) {
  try {
    const data: any = await blogApi.getOne(slug)
    return data?.data || null
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
 // const project = await getProject(params.slug)
  return {
    title: project?.title || 'Project',
    description: project?.short_description || '',
  }
}

export default async function BlogDetailPage({ params }: { params: Params }) {
  const { slug } = await params
  const project = await getProject(slug)

  // Static fallback for development
  const data = project || {
    title: 'StudyAdvisor ERP System',
    short_description: 'Full ERP for student management with mobile app.',
    description: `
      <p>StudyAdvisor ERP is a comprehensive enterprise resource planning system built for managing student enrolments, consultants, and university partnerships across Sri Lanka and overseas.</p>
      <h3>Key Features</h3>
      <ul>
        <li>Student registration and enrolment management</li>
        <li>Consultant and branch management</li>
        <li>University and course catalogue</li>
        <li>Invoicing and payment tracking</li>
        <li>Android mobile app for field agents</li>
        <li>Reporting and analytics dashboard</li>
      </ul>
      <h3>Technical Architecture</h3>
      <p>The backend is built with Laravel 10 using a RESTful API architecture. The frontend admin panel uses Bootstrap with custom UI components. The mobile app is native Android using Java, communicating via REST APIs.</p>
    `,
    screenshot: '',
    live_url: 'https://studyadvisor.lk',
    technologies: ['Laravel', 'MySQL', 'Java', 'Android', 'Bootstrap', 'REST API'],
    category: 'ERP System',
    gradient: 'from-violet-600 to-indigo-600',
    emoji: '🎓',
    year: '2019–2025',
    client: 'StudyAdvisor (Pvt) Ltd',
  }

  return (
    <div className="pt-16 min-h-screen bg-[#f5f7fa]">
      {/* Back */}
      <div className="bg-hero-gradient py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <Link href="/blog" className="inline-flex items-center gap-2 text-slate-DEFAULT hover:text-gold-300 text-sm mb-6 transition-colors">
            <ArrowLeft size={15} /> Back to projects
          </Link>
          <div className="flex flex-wrap gap-3 items-center mb-4">
            <span className="px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/25 text-gold-300 text-xs font-medium">
              {data.category}
            </span>
            <span className="flex items-center gap-1.5 text-slate-muted text-xs">
              <Calendar size={12} /> {data.year}
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">{data.title}</h1>
          <p className="text-slate-DEFAULT max-w-2xl leading-relaxed">{data.short_description}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Screenshot */}
        <div className={`relative h-72 md:h-96 rounded-2xl overflow-hidden mb-10 bg-gradient-to-br ${data.gradient} flex items-center justify-center shadow-card-hover`}>
          {data.screenshot ? (
            <Image 
              src={data.screenshot.startsWith('http') ? data.screenshot : `/${data.screenshot}`}
              alt={data.title} 
              fill 
              className="object-cover" 
            />
          ) : (
            <span className="text-8xl select-none">{data.emoji}</span>
          )}
          {data.live_url && (
            <a href={data.live_url} target="_blank" rel="noopener noreferrer"
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/20 backdrop-blur-sm text-white text-sm font-medium hover:bg-white/30 transition-colors">
              <ExternalLink size={14} /> Visit live site
            </a>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="md:col-span-2">
            <div
              className="prose prose-navy max-w-none text-sm leading-relaxed text-slate-muted
                [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-navy-900 [&_h3]:mt-8 [&_h3]:mb-3
                [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_li]:text-slate-muted"
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-5 shadow-card">
              <p className="text-xs font-medium text-gold-600 uppercase tracking-wider mb-3">Client</p>
              <p className="text-sm font-medium text-navy-900">{data.client}</p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-card">
              <p className="text-xs font-medium text-gold-600 uppercase tracking-wider mb-3">Technologies</p>
              <div className="flex flex-wrap gap-1.5">
                {data.technologies.map((t: string) => (
                  <span key={t} className="tech-badge flex items-center gap-1">
                    <Tag size={10} /> {t}
                  </span>
                ))}
              </div>
            </div>

            <Link href="/contact" className="btn-primary w-full justify-center">
              Start a similar project
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
