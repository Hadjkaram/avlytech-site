'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Accueil', href: '#accueil', active: true },
  { label: 'À propos', href: '#apropos', active: false },
  { label: 'Services', href: '#services', active: false },
  { label: 'Processus', href: '#processus', active: false },
  { label: 'Contact', href: '#contact', active: false },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#f6f8ff]/85 backdrop-blur-lg border-b border-[#25204d]/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#accueil" className="flex items-center gap-3 group">
          <Image
            src="/LOGO AVLYTECH.png"
            alt="AVLYTECH"
            width={42}
            height={42}
            className="object-contain"
            priority
          />
          <span className="font-title font-extrabold text-xl md:text-2xl tracking-tight leading-none">
            <span className="text-[#2f80ed]">Avly</span>
            <span className="text-[#0b0e1a]">tech</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                link.active
                  ? 'text-[#2f80ed]'
                  : 'text-[#0b0e1a] hover:text-[#2f80ed]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          className="md:hidden p-2.5 rounded-xl bg-[#25204d]/5 text-[#25204d] hover:bg-[#25204d]/10 transition"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-5 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-2 text-sm font-semibold transition-colors ${
                link.active ? 'text-[#2f80ed]' : 'text-[#0b0e1a] hover:text-[#2f80ed]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
