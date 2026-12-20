'use client'

import { motion } from 'framer-motion'
import {
  Brain,
  GraduationCap,
  Bot,
  Building2,
  Sparkles,
  ArrowUpRight,
  Check,
} from 'lucide-react'

const aiTracks = [
  {
    badge: '01 • Humain & Adoption',
    icon: GraduationCap,
    accent: '#e67e22',
    title: 'Formation & Acculturation IA',
    tagline: 'Faites de chaque collaborateur un utilisateur augmenté.',
    description:
      'L’IA ne crée de valeur que si vos équipes se l’approprient. Nous formons dirigeants (COMEX), managers et métiers à exploiter concrètement les meilleurs outils IA dans leur quotidien.',
    deliverables: [
      'Masterclass stratégiques pour dirigeants et décideurs',
      'Ateliers pratiques métiers (ventes, marketing, RH, finance, tech)',
      'Prompt engineering avancé & bonnes pratiques de confidentialité',
      'Charte d’usage IA et accompagnement au changement',
    ],
  },
  {
    badge: '02 • Automatisation Intelligente',
    icon: Bot,
    accent: '#1a5b6e',
    title: 'Création d’Agents IA Autonomes',
    tagline: 'Des collaborateurs numériques opérationnels 24h/24.',
    description:
      'Nous concevons des agents IA sur mesure capables de comprendre vos processus, interroger vos outils métiers et exécuter des tâches complexes avec précision et traçabilité.',
    deliverables: [
      'Agents connectés à vos CRM, ERP, emails et bases documentaires',
      'Automatisation du support client, qualification et prospection',
      'Orchestration multi-agents pour workflows complexes',
      'Supervision humaine (Human-in-the-Loop) et contrôle qualité',
    ],
  },
  {
    badge: '03 • Infrastructure & Souveraineté',
    icon: Building2,
    accent: '#4a148c',
    title: 'Conception d’IA en Entreprise',
    tagline: 'Votre propre intelligence interne, privée et sécurisée.',
    description:
      'Transformez votre patrimoine documentaire et vos données propriétaires en un cerveau d’entreprise souverain, hébergé selon vos exigences de sécurité et prêt pour la production.',
    deliverables: [
      'Architectures RAG sécurisées sur vos documents et données internes',
      'Déploiement de modèles privés / souverains et fine-tuning métier',
      'Intégration fluide dans votre SI existant (APIs, SSO, droits d’accès)',
      'Industrialisation MLOps, monitoring des coûts et des performances',
    ],
  },
]

const aiRoadmap = [
  { step: '01', title: 'Audit des cas d’usage', desc: 'Identification des gains rapides et du ROI prioritaire.' },
  { step: '02', title: 'Prototype rapide', desc: 'Validation terrain en quelques semaines sur vos vraies données.' },
  { step: '03', title: 'Déploiement sécurisé', desc: 'Intégration SI, gouvernance, confidentialité et scalabilité.' },
  { step: '04', title: 'Formation & autonomie', desc: 'Prise en main complète par vos équipes métiers.' },
]

export default function AiSection() {
  return (
    <section id="ia" className="relative py-24 md:py-36 bg-white text-[#0a0f14] overflow-hidden">
      <div className="absolute inset-0 bg-grid-light pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl space-y-6 mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#4a148c]/10 border border-[#4a148c]/20 text-[#4a148c] text-xs font-bold uppercase tracking-[0.2em]">
            <Brain size={14} />
            Pilier 02 • Intelligence Artificielle 360°
          </div>

          <h2 className="text-4xl md:text-6xl font-title font-black tracking-tight leading-[1.03]">
            L’Intelligence Artificielle, de la{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#1a5b6e] via-[#4a148c] to-[#e67e22]">
              formation à l’IA d’entreprise.
            </span>
          </h2>

          <p className="text-gray-600 text-lg md:text-xl leading-relaxed font-light">
            Oubliez les effets de mode. Nous déployons une IA pragmatique, rentable et maîtrisée :
            former vos équipes, créer des agents autonomes qui multiplient votre productivité et
            bâtir votre propre architecture IA privée en entreprise.
          </p>
        </motion.div>

        {/* 3 Core AI Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {aiTracks.map((track, idx) => {
            const Icon = track.icon
            return (
              <motion.div
                key={track.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative rounded-3xl bg-white border border-gray-200/90 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className="w-13 h-13 rounded-2xl flex items-center justify-center text-white shadow-md"
                      style={{ backgroundColor: track.accent }}
                    >
                      <Icon size={24} />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-400">
                      {track.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-title font-black text-[#0a0f14] mb-2">
                    {track.title}
                  </h3>
                  <p className="text-sm font-semibold mb-4" style={{ color: track.accent }}>
                    {track.tagline}
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">{track.description}</p>

                  <div className="border-t border-gray-100 pt-5 space-y-3">
                    {track.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white"
                          style={{ backgroundColor: track.accent }}
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* AI Execution Method Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-14 rounded-3xl bg-[#070b10] text-white p-8 md:p-10"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-white/10">
            <div className="flex items-center gap-3">
              <Sparkles size={20} className="text-[#e67e22]" />
              <h3 className="font-title font-bold text-xl md:text-2xl">
                Notre méthode : de l’idée au ROI mesurable
              </h3>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-[#e67e22] hover:text-white transition-colors"
            >
              Planifier un atelier IA
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
            {aiRoadmap.map((item) => (
              <div key={item.step} className="space-y-2">
                <span className="font-title font-black text-3xl text-white/15">{item.step}</span>
                <h4 className="font-title font-bold text-base text-white">{item.title}</h4>
                <p className="text-sm text-gray-400 font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
