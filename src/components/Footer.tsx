'use client'

import AvlytechLogo3D from '@/components/AvlytechLogo3D'

const expertiseLinks = [
  { label: 'Cybersécurité', href: '#domaines' },
  { label: 'Intelligence artificielle', href: '#domaines' },
  { label: 'IA générative', href: '#domaines' },
  { label: 'IA agentique & orchestration', href: '#domaines' },
  { label: 'IA conversationnelle & vocale', href: '#domaines' },
  { label: 'Développement digital', href: '#domaines' },
  { label: 'Conseil & formation', href: '#domaines' },
]

const methodologyLinks = [
  { label: '01 — Diagnose', href: '#methodologie' },
  { label: '02 — Strategize', href: '#methodologie' },
  { label: '03 — Design', href: '#methodologie' },
  { label: '04 — Build', href: '#methodologie' },
  { label: '05 — Deploy', href: '#methodologie' },
  { label: '06 — Optimize', href: '#methodologie' },
]

const cabinetLinks = [
  { label: 'À propos', href: '#apropos' },
  { label: 'Expertises', href: '#expertises' },
  { label: "Domaines d'intervention", href: '#domaines' },
  { label: 'Méthodologie', href: '#methodologie' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#091c22] text-white pt-20 pb-0 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-6">
            <AvlytechLogo3D variant="dark" className="w-24 h-24" />
            <p className="font-title font-bold text-xl leading-snug text-white max-w-xs">
              Cyber, AI &amp; Digital Transformation Partner.
            </p>
            <div className="space-y-2 text-sm text-[#9cc2c9] pt-2">
              <p>Paris, France</p>
              <p>
                <a href="mailto:contact@avlytech.fr" className="hover:text-[#e67e22] transition-colors">
                  contact@avlytech.fr
                </a>
              </p>
              <p>
                <a href="tel:+33658584843" className="hover:text-[#e67e22] transition-colors">
                  +33 6 58 58 48 43
                </a>
              </p>
            </div>
          </div>

          {/* Expertises Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4ec1cf]">
              Expertises
            </h4>
            <ul className="space-y-2.5 text-sm text-[#d4e8ec]">
              {expertiseLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-[#e67e22] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Méthodologie Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4ec1cf]">
              Méthodologie
            </h4>
            <ul className="space-y-2.5 text-sm text-[#d4e8ec]">
              {methodologyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-[#e67e22] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cabinet Column */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4ec1cf]">
              Cabinet
            </h4>
            <ul className="space-y-2.5 text-sm text-[#d4e8ec]">
              {cabinetLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-[#e67e22] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal Strip */}
        <div className="py-7 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#7faab3]">
          <p>© 2026 AVLYTECH. Tous droits réservés.</p>
          <div className="flex flex-wrap gap-6">
            <a
              href="https://wa.me/33658584843"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#25a87a] transition-colors"
            >
              WhatsApp
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Mentions légales
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>

      {/* Signature Oversized Outlined Ghost Wordmark */}
      <div className="w-full overflow-hidden select-none pointer-events-none pt-4 -mb-6 sm:-mb-10">
        <p
          aria-hidden="true"
          className="font-title font-black uppercase text-center leading-[0.82] tracking-[-0.04em] text-[18vw] whitespace-nowrap text-transparent"
          style={{
            WebkitTextStroke: '1px rgba(78, 193, 207, 0.14)',
          }}
        >
          AVLYTECH
        </p>
      </div>
    </footer>
  )
}
