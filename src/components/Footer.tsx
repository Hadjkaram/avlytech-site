'use client'

import { useState, FormEvent } from 'react'
import Image from 'next/image'
import { ChevronRight, CheckCircle2 } from 'lucide-react'

const quickLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Services', href: '#services' },
  { label: 'Processus', href: '#processus' },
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
    <footer className="relative bg-[#13112b] text-white pt-20 pb-10 px-6 overflow-hidden">
      {/* Subtle Decorative Curves matching reference */}
      <div className="absolute -left-40 bottom-0 w-[600px] h-[300px] rounded-full border border-white/[0.04] pointer-events-none" />
      <div className="absolute right-0 top-10 w-[500px] h-[500px] rounded-full bg-[#2f80ed]/[0.04] blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-16">
          {/* Left Dark Card */}
          <div className="md:col-span-5 bg-[#1b183d] rounded-2xl p-8 border border-white/[0.05] space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1.5 flex items-center justify-center">
                <Image
                  src="/LOGO AVLYTECH.png"
                  alt="AVLYTECH"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <span className="font-title font-extrabold text-2xl tracking-tight">
                <span className="text-[#2f80ed]">Avly</span>
                <span className="text-white">tech</span>
              </span>
            </div>

            <div className="border-t border-white/10" />

            <p className="text-sm text-gray-300/80 leading-relaxed font-light">
              Nous accompagnons les entreprises en cybersécurité, Intelligence Artificielle
              (formation, agents IA & IA d’entreprise), développement de sites et applications et
              consultance technologique.
            </p>

            <div className="text-xs text-gray-400 space-y-1 pt-1">
              <p>Paris, France</p>
              <p>contact@avlytech.fr • +33 6 58 58 48 43</p>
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
                    className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    <ChevronRight size={14} className="text-[#2f80ed]" />
                    <span>{link.label}</span>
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
              <p className="inline-flex items-center gap-2 text-xs text-[#66b2ff] font-medium">
                <CheckCircle2 size={14} />
                Merci ! Vous êtes inscrit à nos actualités.
              </p>
            ) : (
              <p className="text-sm text-gray-400 font-light">
                Recevez les dernières nouvelles et mises à jour Cybersécurité & IA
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
