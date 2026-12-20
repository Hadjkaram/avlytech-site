'use client'

import { useState } from 'react'
import AvlytechLogo3D from '@/components/AvlytechLogo3D'

const navLinks = [
  { label: 'Expertise', href: '#expertises' },
  { label: 'Méthodologie', href: '#methodologie' },
  { label: 'Domaines', href: '#domaines' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-[#0c242c]/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#accueil" aria-label="AVLYTECH Accueil" className="inline-flex items-center">
          <AvlytechLogo3D variant="light" className="w-[66px] h-[66px] md:w-[72px] md:h-[72px]" />
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#0c242c] hover:text-[#e67e22] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href="#contact"
            className="bg-[#0c242c] hover:bg-[#e67e22] text-white px-6 py-3 text-xs font-semibold tracking-wide transition-colors"
          >
            Parler à un consultant
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          className="lg:hidden px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#0c242c] border border-[#0c242c]/20 cursor-pointer"
        >
          {mobileOpen ? 'Fermer' : 'Menu'}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#0c242c]/10 px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-semibold text-[#0c242c] hover:text-[#e67e22] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center bg-[#0c242c] hover:bg-[#e67e22] text-white px-6 py-3.5 text-xs font-semibold tracking-wide transition-colors"
          >
            Parler à un consultant
          </a>
        </div>
      )}
    </header>
  )
}
