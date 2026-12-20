'use client'

import { useState, FormEvent } from 'react'
import AvlytechLogo3D from '@/components/AvlytechLogo3D'

const quickLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Services & Expertises', href: '#services' },
  { label: 'Processus', href: '#processus' },
  { label: 'Contact', href: '#contact' },
  { label: 'Politique de confidentialité', href: '#contact' },
  { label: "Conditions d'utilisation", href: '#contact' },
]

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    setSubscribed(true)
    setNewsletterEmail('')
  }

  return (
    <footer className="bg-[#13112b] text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-16">
          {/* Left Column */}
          <div className="md:col-span-5 bg-[#1b183d] rounded-lg p-8 border border-white/10 space-y-6">
            <div className="flex items-center">
              <AvlytechLogo3D variant="dark" className="w-24 h-24" />
            </div>

            <div className="border-t border-white/10" />

            <p className="text-sm text-gray-300 leading-relaxed font-light">
              Nous accompagnons les entreprises en cybersécurité, intelligence artificielle,
              IA générative et agentique, développement digital, conseil et formation.
            </p>

            <div className="text-xs text-gray-400 space-y-1 pt-1">
              <p>Paris, France</p>
              <p>contact@avlytech.fr — +33 6 58 58 48 43</p>
            </div>
          </div>

          {/* Middle Column : Liens rapides */}
          <div className="md:col-span-3 space-y-5 md:pt-2">
            <h4 className="font-title font-bold text-lg text-white">Liens rapides</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column : Newsletter */}
          <div className="md:col-span-4 space-y-5 md:pt-2">
            <h4 className="font-title font-bold text-lg text-white">Newsletter</h4>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Votre adresse e-mail ici"
                className="w-full bg-white text-[#0b0e1a] placeholder:text-gray-400 px-4 py-3.5 rounded-md text-sm outline-none focus:ring-2 focus:ring-[#2f80ed]"
              />
              <button
                type="submit"
                className="w-full bg-[#102657] hover:bg-[#2f80ed] text-white font-semibold text-sm py-3.5 rounded-md transition-colors cursor-pointer"
              >
                S’abonner
              </button>
            </form>
            {subscribed ? (
              <p className="text-xs text-[#66b2ff] font-medium">
                Merci, vous êtes inscrit à nos actualités.
              </p>
            ) : (
              <p className="text-sm text-gray-400 font-light">
                Recevez nos dernières actualités Cybersécurité, IA et Digital.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>AVLYTECH DIGITAL AGENCY</p>
          <p>Droits d’auteur © 2026 Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
