'use client'

import { useState, useEffect, useRef } from 'react'
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react'
import toast from 'react-hot-toast'
import { setOptions, importLibrary } from '@googlemaps/js-api-loader'
import { contactApi } from '@/lib/api'

const CONTACT_DETAILS = [
  { icon: MapPin, label: 'Location',  value: 'Galle, Southern Province, Sri Lanka' },
  { icon: Mail,   label: 'Email',     value: 'gayan622@gmail.com',  href: 'mailto:gayan622@gmail.com' },
  { icon: Phone,  label: 'Phone',     value: '+94 711 622 622',     href: 'tel:+94711622622' },
  { icon: Github, label: 'GitHub',    value: 'github.com/gayan622',  href: 'https://github.com' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/gayan622', href: 'https://linkedin.com' },
]

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

export default function ContactPage() {
  const [form, setForm]       = useState<FormData>({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [sent, setSent]       = useState(false)
  const mapRef = useRef<HTMLDivElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields')
      return
    }
    setLoading(true)
    try {
      await contactApi.send(form)
      setSent(true)
      toast.success('Message sent! I\'ll reply within 24 hours.')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (e: any) {
      toast.error(e.message || 'Failed to send. Please email directly.')
    } finally {
      setLoading(false)
    }
  }



// ... inside your component

useEffect(() => {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY
  if (!apiKey || !mapRef.current) return

  // ✅ 1. Set your options globally once
  setOptions({
    apiKey: apiKey,
    version: "weekly",
  } as any)

  const initMap = async () => {
  try {
    const { Map } = await importLibrary("maps") as google.maps.MapsLibrary
    const { AdvancedMarkerElement, PinElement } = await importLibrary("marker") as google.maps.MarkerLibrary

    const position = { lat: 6.0258, lng: 80.2175} // Galle

    const map = new Map(mapRef.current!, {
      center: position,
      zoom: 14,
      // Use this specific Demo ID to bypass the error during development
      mapId: "4504f99051353174", 
      disableDefaultUI: true,
    });

    // ✅ FIXED: Create the pin without using .element
    const pin = new PinElement({
      background: '#c9a84c',
      borderColor: '#fff',
      glyphColor: '#fff',
    })

    // ✅ FIXED: Pass 'pin' directly, NOT 'pin.element'
    new AdvancedMarkerElement({
      map,
      position: position,
      title: 'Gayan622 — Galle',
      content: pin, 
    })
  } catch (error) {
    console.error("Maps error:", error)
  }
}

  initMap()
}, [])

  return (
    <div className="pt-16 min-h-screen bg-[#0f1b2d]">
      {/* Hero */}
      <div className="bg-hero-gradient py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-medium text-gold-500 uppercase tracking-widest mb-3">Get in touch</p>
          <h1 className="font-display text-5xl font-bold text-white mb-4">Contact</h1>
          <div className="gold-divider" />
          <p className="text-slate-DEFAULT max-w-xl">
            Have a project in mind? Let&apos;s discuss your requirements and build something great together.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-14  text-black/80">
        <div className="grid lg:grid-cols-2 gap-10">

          {/* ── Form ── */}
          <div className="bg-white rounded-3xl p-8 shadow-card">
            <h2 className="font-display text-2xl font-bold text-navy-900 mb-1">Send a message</h2>
            <div className="gold-divider" />

            {sent ? (
              <div className="text-center py-12">
                <p className="text-4xl mb-4">✉️</p>
                <p className="font-display text-xl font-bold text-navy-900 mb-2">Message sent!</p>
                <p className="text-slate-muted text-sm">I'll get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="btn-secondary mt-6">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-muted uppercase tracking-wider mb-1.5">
                      Name <span className="text-red-400">*</span>
                    </label>
                    <input name="name" value={form.name} onChange={handleChange}
                      placeholder="Your full name" className="input-field" required />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-muted uppercase tracking-wider mb-1.5">
                      Email <span className="text-red-400">*</span>
                    </label>
                    <input name="email" type="email" value={form.email} onChange={handleChange}
                      placeholder="your@email.com" className="input-field" required />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-muted uppercase tracking-wider mb-1.5">
                    Subject
                  </label>
                  <input name="subject" value={form.subject} onChange={handleChange}
                    placeholder="Project enquiry" className="input-field" />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-muted uppercase tracking-wider mb-1.5">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea name="message" value={form.message} onChange={handleChange}
                    placeholder="Tell me about your project — requirements, timeline, budget…"
                    rows={5} className="input-field resize-none" required />
                </div>

                <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" />
                      Sending…
                    </span>
                  ) : (
                    <><Send size={15} /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* ── Info + Map ── */}
          <div className="space-y-5">
            {/* Contact details */}
            <div className="bg-white rounded-3xl p-8 shadow-card">
              <h2 className="font-display text-2xl font-bold text-navy-900 mb-1">Contact details</h2>
              <div className="gold-divider" />
              <div className="space-y-4">
                {CONTACT_DETAILS.map((d) => (
                  <div key={d.label} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-navy-900 flex items-center justify-center flex-shrink-0">
                      <d.icon size={16} className="text-gold-400" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-muted uppercase tracking-wider">{d.label}</p>
                      {d.href ? (
                        <a href={d.href} target="_blank" rel="noopener noreferrer"
                          className="text-sm font-medium text-navy-900 hover:text-gold-600 transition-colors">
                          {d.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-navy-900">{d.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Map */}
            <div className="rounded-3xl overflow-hidden shadow-card border border-navy-50">
              <div ref={mapRef} className="w-full h-56 bg-[#f0f4f8]" />
            </div>

            <div className="bg-gold-500/8 border border-gold-500/20 rounded-2xl p-5">
              <p className="text-sm font-medium text-gold-800 mb-1">⚡ Quick response</p>
              <p className="text-xs text-gold-700">
                I typically respond within 24 hours on weekdays. For urgent projects, mention it in your message.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
