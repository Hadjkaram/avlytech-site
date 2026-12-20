'use client'

import Image from 'next/image'
import { Instagram, Linkedin, Twitter, ArrowUpRight } from 'lucide-react'

const expertiseLinks = [
  { label: 'Cybersécurité', href: '#cybersecurite' },
  { label: 'Intelligence Artificielle', href: '#ia' },
  { label: 'Sites & Applications', href: '#developpement' },
  { label: 'Consultance Stratégique', href: '#consultance' },
]

export default function Footer() {
  return (
    <footer className="bg-[#05080d] text-white border-t border-white/10 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Colonne 1 : Brand */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1.5 flex items-center justify-center">
                <Image src="/LOGO AVLYTECH.png" alt="AVLYTECH" width={32} height={32} className="object-contain" />
              </div>
              <span className="text-2xl font-title font-black tracking-tight">AVLYTECH</span>
            </div>
            <p className="text-gray-400 max-w-sm font-light leading-relaxed text-sm">
              Cybersécurité stratégique, Intelligence Artificielle en entreprise, développement web
              & mobile et consultance technologique. Propulser votre transformation digitale avec
              audace et sécurité.
            </p>
            <div className="flex gap-3">
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="p-3 bg-white/5 rounded-full hover:bg-[#1a5b6e] transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="Instagram"
                className="p-3 bg-white/5 rounded-full hover:bg-[#e67e22] transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="Twitter"
                className="p-3 bg-white/5 rounded-full hover:bg-[#4a148c] transition"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Colonne 2 : Expertises */}
          <div className="md:col-span-4 space-y-5">
            <h4 className="font-title font-bold text-xs uppercase tracking-[0.22em] text-gray-500">
              Expertises
            </h4>
            <ul className="space-y-3.5 text-gray-300 font-light text-sm">
              {expertiseLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#e67e22] transition inline-flex items-center gap-2"
                  >
                    {item.label}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Bureaux & Contact */}
          <div className="md:col-span-3 space-y-5">
            <h4 className="font-title font-bold text-xs uppercase tracking-[0.22em] text-gray-500">
              Bureaux
            </h4>
            <ul className="space-y-3.5 text-gray-300 font-light text-sm">
              <li>Paris, France</li>
              <li>
                <a href="mailto:contact@avlytech.fr" className="hover:text-white transition">
                  contact@avlytech.fr
                </a>
              </li>
              <li>
                <a href="tel:+33658584843" className="hover:text-white transition">
                  +33 6 58 58 48 43
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] uppercase tracking-[0.2em] text-gray-500 font-medium">
          <p>© 2026 AVLYTECH DIGITAL AGENCY</p>
          <div className="flex gap-8">
            <a href="#contact" className="hover:text-white transition">
              Mentions Légales
            </a>
            <a href="#contact" className="hover:text-white transition">
              Confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
