import Link from 'next/link'
import { Github, Linkedin, Globe, Mail } from 'lucide-react' 

const links = [
  { href: '/',        label: 'Home' },
  { href: '/about',   label: 'About' },
  { href: '/blog',    label: 'Blog' },
  { href: '/shop',    label: 'Shop' },
  { href: '/contact', label: 'Contact' },
]

const socials = [
  { href: 'https://github.com/',   icon: Github,   label: 'GitHub' },
  { href: 'https://linkedin.com/', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://gayan622.online', icon: Globe,  label: 'Website' },
  { href: 'mailto:you@email.com',  icon: Mail,     label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-gold-500/10">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <p className="font-display text-xl font-bold text-gold-400 mb-3">Gayan622</p>
            <p className="text-sm text-slate-muted leading-relaxed max-w-xs">
              Web Developer &amp; Designer from Galle, Sri Lanka. Building responsive, high-quality web solutions since 2007.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-medium text-slate-DEFAULT uppercase tracking-widest mb-4">Pages</p>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-slate-muted hover:text-gold-300 transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <p className="text-xs font-medium text-slate-DEFAULT uppercase tracking-widest mb-4">Connect</p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-navy-800 border border-gold-500/10 flex items-center justify-center text-slate-DEFAULT hover:text-gold-300 hover:border-gold-500/30 transition-all"
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
            <p className="text-xs text-slate-muted mt-6">
              Galle, Southern Province<br />Sri Lanka 🇱🇰
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-muted">
            © {new Date().getFullYear()} Gayan622 Online. All rights reserved.
          </p>
          <p className="text-xs text-slate-muted">
            Built with <span className="text-gold-400">Next.js</span> &amp; <span className="text-gold-400">Laravel</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
