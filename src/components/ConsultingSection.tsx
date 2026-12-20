'use client'

import { motion } from 'framer-motion'
import {
  Compass,
  Briefcase,
  GitBranch,
  LineChart,
  ArrowUpRight,
} from 'lucide-react'

const consultingServices = [
  {
    icon: Compass,
    title: 'Audit 360° & Feuille de Route Digitale',
    description:
      'Diagnostic complet de votre système d’information, de votre maturité cybersécurité et de vos opportunités IA pour bâtir un plan d’action priorisé et chiffré.',
  },
  {
    icon: Briefcase,
    title: 'Direction CTO & CISO Externalisée',
    description:
      'Bénéficiez d’une direction technique et sécurité de haut niveau à la demande : arbitrages d’architecture, cadrage budgétaire, recrutement et pilotage prestataires.',
  },
  {
    icon: GitBranch,
    title: 'Gouvernance IA, Data & Sécurité',
    description:
      'Définition des règles d’usage, choix des modèles et infrastructures, maîtrise des risques réglementaires et alignement entre enjeux métiers et contraintes techniques.',
  },
  {
    icon: LineChart,
    title: 'Accompagnement & Transformation de Bout en Bout',
    description:
      'De la réflexion stratégique jusqu’au déploiement opérationnel : nous restons à vos côtés pour sécuriser chaque jalon et mesurer l’impact concret sur votre croissance.',
  },
]

export default function ConsultingSection() {
  return (
    <section id="consultance" className="py-24 md:py-36 bg-white text-[#0a0f14]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-[2.25rem] bg-gradient-to-br from-[#070b10] via-[#0d1922] to-[#1a5b6e] text-white p-8 sm:p-12 md:p-16 relative overflow-hidden">
          <div className="absolute -right-24 -top-24 w-96 h-96 bg-[#e67e22]/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute -left-24 -bottom-24 w-96 h-96 bg-[#4a148c]/25 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#f5b06d] text-xs font-bold uppercase tracking-[0.2em]">
                <Compass size={14} />
                Pilier 04 • Consultance Transversale
              </div>

              <h2 className="text-4xl md:text-5xl font-title font-black tracking-tight leading-[1.05]">
                Un seul partenaire stratégique pour orchestrer tout votre écosystème.
              </h2>

              <p className="text-gray-300 text-base md:text-lg leading-relaxed font-light">
                Cybersécurité, Intelligence Artificielle, développement web et mobile : ces
                domaines ne peuvent plus être pensés en silos. Notre pôle consultance vous aide à
                prendre les bonnes décisions technologiques, éviter les impasses coûteuses et
                transformer chaque investissement en avantage durable.
              </p>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 bg-[#e67e22] hover:bg-white hover:text-[#070b10] text-white transition-all px-7 py-4 rounded-full font-title font-bold text-xs uppercase tracking-wider"
                >
                  Réserver une session de conseil
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {consultingServices.map((service, idx) => {
                const Icon = service.icon
                return (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="p-6 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 hover:border-white/25 transition-all space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#f5b06d]">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-title font-bold text-lg text-white leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-300 font-light leading-relaxed">
                      {service.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
