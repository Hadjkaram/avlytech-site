'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navLinks = [
  { label: 'Cybersécurité', href: '#cybersecurite' },
  { label: 'IA & Agents', href: '#ia' },
  { label: 'Sites & Apps', href: '#developpement' },
  { label: 'Consultance', href: '#consultance' },
  { label: "L'Agence", href: '#agence' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#070b10]/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 md:w-11 md:h-11 rounded-xl bg-white/95 p-1.5 flex items-center justify-center shadow-sm">
            <Image
              src="/LOGO AVLYTECH.png"
              alt="AVLYTECH"
              width={40}
              height={40}
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-title font-black text-lg tracking-tight text-white leading-none">
              AVLYTECH
            </span>
            <span className="text-[9px] uppercase tracking-[0.28em] text-gray-400 font-semibold mt-0.5">
              Cyber • IA • Digital
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-300 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-white text-[#070b10] hover:bg-[#e67e22] hover:text-white transition-all px-5 py-2.5 rounded-full font-title font-bold text-xs uppercase tracking-wider"
          >
            Parlons de votre projet
            <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          className="lg:hidden p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 transition"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#070b10]/95 backdrop-blur-2xl border-t border-white/10 px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm uppercase tracking-[0.2em] font-semibold text-gray-200 hover:text-[#e67e22] py-2 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#e67e22] text-white px-6 py-3.5 rounded-full font-title font-bold text-xs uppercase tracking-wider"
          >
            Parlons de votre projet
            <ArrowUpRight size={15} />
          </a>
        </div>
      )}
    </header>
  )
}
