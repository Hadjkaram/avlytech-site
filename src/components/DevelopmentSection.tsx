'use client'

import { motion } from 'framer-motion'
import {
  Globe,
  Smartphone,
  Layers,
  Gauge,
  Code2,
  ArrowUpRight,
} from 'lucide-react'

const devCapabilities = [
  {
    icon: Globe,
    title: 'Sites Web & Plateformes Haute Conversion',
    description:
      'Sites institutionnels, vitrines premium, portails métiers et plateformes e-commerce ultra-rapides. Architecture Next.js & React pensée pour le SEO, la vitesse et la conversion.',
    tags: ['Next.js', 'React', 'TypeScript', 'SEO Technique'],
  },
  {
    icon: Smartphone,
    title: 'Applications Mobiles iOS & Android',
    description:
      'Expériences mobiles fluides, robustes et engageantes, développées en cross-platform ou natif pour accompagner vos utilisateurs partout, même à forte charge.',
    tags: ['Flutter', 'React Native', 'iOS / Android', 'Offline-first'],
  },
  {
    icon: Layers,
    title: 'SaaS, APIs & Outils Métiers Sur-Mesure',
    description:
      'Conception de logiciels internes, tableaux de bord décisionnels et plateformes SaaS scalables connectées à votre écosystème existant.',
    tags: ['Cloud-Native', 'APIs Sécurisées', 'Microservices', 'Scalabilité'],
  },
  {
    icon: Gauge,
    title: 'UX/UI Design & Performance Native',
    description:
      'Chaque écran est conçu pour être clair, mémorable et intuitif. Nous intégrons nativement la cybersécurité et des briques IA dès la première ligne de code.',
    tags: ['Design System', 'Accessibilité', 'Security-by-Design', 'IA Ready'],
  },
]

export default function DevelopmentSection() {
  return (
    <section
      id="developpement"
      className="py-24 md:py-36 bg-[#f7f9fb] text-[#0a0f14] border-y border-gray-200/70"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl space-y-5"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1a5b6e]/10 border border-[#1a5b6e]/20 text-[#1a5b6e] text-xs font-bold uppercase tracking-[0.2em]">
              <Code2 size={14} />
              Pilier 03 • Développement Web & Apps
            </div>

            <h2 className="text-4xl md:text-6xl font-title font-black tracking-tight leading-[1.03]">
              Des sites et applications conçus pour{' '}
              <span className="text-[#1a5b6e]">performer et durer.</span>
            </h2>

            <p className="text-gray-600 text-lg md:text-xl font-light leading-relaxed">
              Votre produit digital est votre premier ambassadeur. Nous concevons et développons des
              sites web, applications mobiles et plateformes sur mesure qui allient design
              d’exception, vitesse d’exécution et robustesse industrielle.
            </p>
          </motion.div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 self-start lg:self-end bg-[#0a0f14] text-white hover:bg-[#1a5b6e] transition-colors px-7 py-4 rounded-full font-title font-bold text-xs uppercase tracking-wider shrink-0"
          >
            Lancer votre produit digital
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {devCapabilities.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-white rounded-3xl p-8 border border-gray-200/80 hover:border-[#1a5b6e]/50 hover:shadow-lg transition-all flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#1a5b6e]/10 text-[#1a5b6e] flex items-center justify-center">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-2xl font-title font-bold text-[#0a0f14]">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed font-light">{item.description}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
