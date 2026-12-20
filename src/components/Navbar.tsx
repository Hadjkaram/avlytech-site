'use client'

import { useState } from 'react'
import AvlytechLogo3D from '@/components/AvlytechLogo3D'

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
    <header className="fixed top-0 inset-x-0 z-50 bg-[#f6f8ff]/95 backdrop-blur-md border-b border-[#25204d]/10">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <a href="#accueil" aria-label="AVLYTECH Accueil" className="inline-flex items-center">
          <AvlytechLogo3D variant="light" className="w-[74px] h-[74px] md:w-[82px] md:h-[82px]" />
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
          aria-expanded={mobileOpen}
          className="md:hidden px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#25204d] border border-[#25204d]/15 rounded-md cursor-pointer"
        >
          {mobileOpen ? 'Fermer' : 'Menu'}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-5 space-y-3 shadow-sm">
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
