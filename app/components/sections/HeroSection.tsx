'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Download, MapPin } from 'lucide-react'

const skills = ['Next.js', 'Laravel', 'React', 'MySQL', 'Java', 'Android', 'UI/UX']

const stats = [
  { value: '15+', label: 'Years experience' },
  { value: '50+', label: 'Projects delivered' },
  { value: '3',   label: 'Countries served' },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-hero-gradient flex items-center overflow-hidden pt-16">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-gold-500/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-navy-600/30 blur-3xl" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(201,168,76,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            {/* Location badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-300 text-xs font-medium mb-6"
            >
              <MapPin size={12} />
              Galle, Sri Lanka
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-display text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-5"
            >
              Web Developer
              <br />
              <span className="text-gold-gradient">&amp; Designer</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-slate-DEFAULT text-base leading-relaxed mb-8 max-w-md"
            >
              15+ years building responsive, high-performance web applications and mobile apps.
              Specialising in modern UI/UX, full-stack development with Next.js &amp; Laravel,
              and Android development.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <Link href="/blog" className="btn-primary">
                View My Work <ArrowRight size={15} />
              </Link>
              <Link href="/contact" className="btn-secondary">
                Get in Touch
              </Link>
              <a
                href="/cv.pdf"
                download
                className="btn-secondary"
              >
                <Download size={14} /> Download CV
              </a>
            </motion.div>

            {/* Skill tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="flex flex-wrap gap-2"
            >
              {skills.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + i * 0.05 }}
                  className="tech-badge"
                  style={{
                    background: 'rgba(201,168,76,0.08)',
                    color: '#e8c97a',
                    borderColor: 'rgba(201,168,76,0.2)',
                  }}
                >
                  {s}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Right — avatar + stats */}
          <div className="flex flex-col items-center lg:items-end gap-8">
            {/* Avatar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.7, type: 'spring', stiffness: 100 }}
              className="relative"
            >
              <div className="w-52 h-52 lg:w-64 lg:h-64 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center font-display text-7xl lg:text-8xl font-bold text-navy-900 shadow-gold animate-float border-4 border-gold-500/30">
                G
              </div>
              {/* Ring */}
              <div className="absolute inset-[-12px] rounded-full border border-gold-500/15 animate-pulse-gold" />
              {/* Availability badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
                className="absolute bottom-4 right-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-800 border border-green-500/30 text-xs font-medium text-green-400"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Available for work
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-3 gap-4 w-full max-w-sm"
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="glass-card rounded-2xl p-4 text-center"
                >
                  <p className="font-display text-2xl font-bold text-gold-400">{s.value}</p>
                  <p className="text-xs text-slate-muted mt-0.5 leading-tight">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
