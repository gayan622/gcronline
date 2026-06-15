
import HeroSection     from '@/components/sections/HeroSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import ServicesSection from '@/components/sections/ServicesSection'
import MapSection      from '@/components/sections/MapSection'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <>
      {/* 1. Hero — visible immediately */}
      <HeroSection />

      {/* 2. Featured projects — reveals on scroll */}
      <ProjectsSection />

      {/* 3. Services — reveals on scroll */}
      <ServicesSection />

      {/* 4. World map — reveals on scroll */}
      <MapSection />

      {/* 5. CTA band */}
      <section className="py-16 bg-linear-to-r from-navy-900 via-navy-800 to-navy-900 border-t border-gold-500/10">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Ready to start a project?
          </h2>
          <p className="text-slate-DEFAULT mb-8">
            Let`&apos;`s build something great together. Reach out and let`&apos;`s discuss your requirements.
          </p>
          <Link href="/contact" className="btn-primary text-base px-8 py-4">
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
