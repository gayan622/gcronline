import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'Career history, skills, and journey of Gayan — Web Developer & Designer from Sri Lanka.',
}

const timeline = [
  {
    period: '2019 — Present',
    role: 'Senior Web Developer & Designer',
    company: 'StudyAdvisor (Pvt) Ltd',
    desc: 'Built and maintains the complete ERP system for student enrolment and management. Architected the system from scratch using Laravel and MySQL. Also developed the student mobile app using Java & Android Studio.',
    current: true,
  },
  {
    period: '2007 — 2019',
    role: 'Web Developer & Designer',
    company: 'CeyNet Software Solution (Pvt) Ltd',
    desc: '12 years delivering web solutions across multiple industries. Built corporate portals, CMS platforms, and client dashboards. Led frontend redesigns and backend performance improvements.',
    current: false,
  },
  {
    period: '2005 — 2007',
    role: 'Junior Developer',
    company: 'Freelance & Early Career',
    desc: 'Started building websites for local businesses. Developed core skills in HTML, CSS, PHP and client communication.',
    current: false,
  },
]

const skills = [
  { category: 'Frontend',  items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { category: 'Backend',   items: ['Laravel', 'PHP', 'REST APIs', 'Node.js'] },
  { category: 'Database',  items: ['MySQL', 'PostgreSQL', 'Redis'] },
  { category: 'Mobile',    items: ['Android', 'Java', 'Android Studio'] },
  { category: 'DevOps',    items: ['Linux', 'Nginx', 'Docker', 'Git', 'CI/CD'] },
  { category: 'Design',    items: ['Figma', 'UI/UX', 'Responsive Design', 'Adobe XD'] },
]

export default function AboutPage() {
  return (
    <div className="pt-16 min-h-screen bg-[#0f1b2d] ">
      {/* Hero */}
      <div className="bg-hero-gradient py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-medium text-gold-500 uppercase tracking-widest mb-3">My story</p>
          <h1 className="font-display text-5xl font-bold text-white mb-4">About Me</h1>
          <div className="gold-divider" />
          <p className="text-slate-DEFAULT max-w-2xl leading-relaxed">
            Web Developer &amp; Designer with over 15 years of experience. I specialise in building
            modern, performant web applications and mobile apps — from idea to deployment.
          </p>
        </div>
      </div>

      {/* Career timeline */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="font-display text-3xl font-bold text-navy-900 mb-3">Career Journey</h2>
        <div className="gold-divider" />

        <div className="relative pl-8 mt-8">
          {/* Vertical line */}
          <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold-400 to-gold-400/10" />

          {timeline.map((item, i) => (
            <div key={i} className="relative mb-10  text-black/80">
              {/* Dot */}
              <div
                className="absolute -left-[27px] top-1 w-4 h-4 rounded-full border-2 border-white"
                style={{ background: item.current ? '#c9a84c' : '#8da3be' }}
              />

              <div className="bg-white rounded-2xl p-6 shadow-card">
                <p className="text-xs font-medium text-gold-600 uppercase tracking-wider mb-1">{item.period}</p>
                <h3 className="font-display text-xl font-bold text-navy-900">{item.role}</h3>
                <p className="text-sm text-gold-700 font-medium mb-3">{item.company}</p>
                <p className="text-sm text-slate-muted leading-relaxed">{item.desc}</p>
                {item.current && (
                  <span className="mt-3 inline-flex items-center gap-1 text-xs text-green-600 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    Current position
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Skills */}
        <h2 className="font-display text-3xl font-bold text-navy-900 mt-16 mb-3">Technical Skills</h2>
        <div className="gold-divider" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {skills.map((s) => (
            <div key={s.category} className="bg-white rounded-2xl p-5 shadow-card  text-black/80">
              <p className="text-xs font-medium text-gold-600 uppercase tracking-wider mb-3">{s.category}</p>
              <div className="flex flex-wrap gap-1.5">
                {s.items.map((item) => (
                  <span key={item} className="tech-badge">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
