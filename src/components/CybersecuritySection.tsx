'use client'

import { motion } from 'framer-motion'
import {
  ShieldCheck,
  ShieldAlert,
  Lock,
  Radar,
  FileCheck2,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react'

const cyberPillars = [
  {
    icon: Radar,
    title: 'Audits Offensifs & Tests d’Intrusion',
    subtitle: 'Frappez vos failles avant les attaquants',
    description:
      'Nous simulons des cyberattaques réelles sur vos applications, réseaux et infrastructures cloud pour révéler vos angles morts et les verrouiller durablement.',
  },
  {
    icon: Lock,
    title: 'Architecture Zero-Trust & Protection des Données',
    subtitle: 'Votre capital informationnel sous haute garde',
    description:
      'Chiffrement de bout en bout, gestion stricte des accès et cloisonnement réseau : vos données clients, financières et vos modèles IA restent inaccessibles aux intrus.',
  },
  {
    icon: FileCheck2,
    title: 'Conformité & Confiance Marché',
    subtitle: 'Transformez la norme en avantage commercial',
    description:
      'Alignement RGPD, ISO 27001 et NIS2 : rassurez vos grands comptes, remportez des appels d’offres exigeants et prouvez la maturité de votre gouvernance.',
  },
  {
    icon: ShieldAlert,
    title: 'Résilience & Plan de Continuité',
    subtitle: 'Ne laissez jamais un incident stopper votre business',
    description:
      'Détection précoce, durcissement des systèmes, sauvegardes immuables et protocole de réponse rapide pour maintenir votre activité quoi qu’il arrive.',
  },
]

const businessImpacts = [
  'Protège votre chiffre d’affaires contre l’arrêt brutal d’activité',
  'Préserve la confiance de vos clients, partenaires et investisseurs',
  'Sécurise votre croissance digitale et vos déploiements IA',
  'Accélère la signature de contrats grands comptes & institutionnels',
]

export default function CybersecuritySection() {
  return (
    <section
      id="cybersecurite"
      className="relative py-24 md:py-36 bg-[#070b10] text-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-dark pointer-events-none" />
      <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] bg-[#1a5b6e]/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-[#e67e22]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left Marketing Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1a5b6e]/20 border border-[#1a5b6e]/40 text-[#66c2db] text-xs font-bold uppercase tracking-[0.2em]">
              <ShieldCheck size={14} />
              Pilier 01 • Cybersécurité
            </div>

            <h2 className="text-4xl md:text-6xl font-title font-black tracking-tight leading-[1.02]">
              La cybersécurité n’est pas une dépense.{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#5bc0de] to-[#e67e22]">
                C’est votre assurance croissance.
              </span>
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed font-light">
              Il faut des années pour bâtir la réputation d’une entreprise, et quelques minutes à
              une cyberattaque pour l’ébranler. Chez <strong className="text-white font-semibold">AVLYTECH</strong>,
              nous traduisons la sécurité informatique en un véritable levier de performance : vos
              équipes innovent sereinement, vos clients vous choisissent pour votre fiabilité, et
              vos actifs critiques restent hors d’atteinte.
            </p>

            <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[#e67e22] font-bold">
                Ce que cela change pour votre entreprise
              </p>
              <ul className="space-y-3">
                {businessImpacts.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-200">
                    <CheckCircle2 size={17} className="text-[#5bc0de] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-white text-[#070b10] hover:bg-[#e67e22] hover:text-white transition-all px-7 py-4 rounded-full font-title font-bold text-sm uppercase tracking-wider"
            >
              Demander un diagnostic cybersécurité
              <ArrowUpRight size={17} />
            </a>
          </motion.div>

          {/* Right Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cyberPillars.map((pillar, index) => {
              const Icon = pillar.icon
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group p-7 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-[#1a5b6e] hover:bg-white/[0.06] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#1a5b6e]/20 border border-[#1a5b6e]/40 flex items-center justify-center text-[#5bc0de] mb-6 group-hover:scale-105 transition-transform">
                      <Icon size={22} />
                    </div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#e67e22] font-bold mb-2">
                      {pillar.subtitle}
                    </p>
                    <h3 className="text-xl font-title font-bold text-white mb-3 leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed font-light">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}

            {/* Bottom Callout Banner inside grid */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="sm:col-span-2 p-7 rounded-3xl bg-gradient-to-r from-[#1a5b6e]/30 via-[#1a5b6e]/15 to-[#4a148c]/25 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <div className="space-y-1.5">
                <p className="text-xs uppercase tracking-[0.22em] text-[#5bc0de] font-bold">
                  Approche Security-by-Design
                </p>
                <p className="text-base md:text-lg font-title font-bold text-white">
                  Un niveau d’exigence issu d’environnements critiques et gouvernementaux.
                </p>
                <p className="text-sm text-gray-300 font-light">
                  Chaque audit s’accompagne d’un plan d’action clair, priorisé par impact métier,
                  compréhensible aussi bien par la direction que par vos équipes techniques.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
