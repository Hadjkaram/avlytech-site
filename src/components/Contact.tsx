'use client'

import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  Send,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Check,
  ShieldCheck,
  Cpu,
  Sparkles,
  Bot,
  PhoneCall,
  Code2,
  Compass,
} from 'lucide-react'

const interventionDomains = [
  {
    id: 'cybersecurite',
    number: '01',
    title: 'Cybersécurité',
    icon: ShieldCheck,
    description:
      'Sécuriser les infrastructures, les applications et les données grâce à des audits, des analyses de vulnérabilités et des stratégies de protection adaptées aux enjeux des organisations.',
    keywords: [
      'Audit de sécurité',
      'Audit applicatif',
      'Sécurité des infrastructures',
      'Protection des données',
    ],
    theme: {
      dark: false,
      accent: '#2563eb',
      cardBg: 'bg-gradient-to-br from-[#eff6ff] via-white to-white',
      border: 'border-[#bfdbfe]/80 hover:border-[#2563eb]/60',
      selectedRing: 'border-[#2563eb] ring-2 ring-[#2563eb]/20 shadow-lg shadow-[#2563eb]/10',
      iconBg: 'bg-[#dbeafe] text-[#1d4ed8]',
      iconSelected: 'bg-[#2563eb] text-white shadow-md shadow-[#2563eb]/30',
      tagBg: 'bg-[#eff6ff] text-[#1e40af] border-[#bfdbfe]/80',
      dot: '#2563eb',
    },
  },
  {
    id: 'intelligence-artificielle',
    number: '02',
    title: 'Intelligence artificielle',
    icon: Cpu,
    description:
      "Concevoir des modèles intelligents capables d'analyser, de prédire, de reconnaître et d'automatiser des tâches complexes à partir des données.",
    keywords: [
      'Machine Learning',
      'Deep Learning',
      'PyTorch',
      'YOLO',
      'Conception et entraînement de modèles IA',
    ],
    theme: {
      dark: false,
      accent: '#7c3aed',
      cardBg: 'bg-gradient-to-br from-[#f5f3ff] via-white to-white',
      border: 'border-[#ddd6fe]/80 hover:border-[#7c3aed]/60',
      selectedRing: 'border-[#7c3aed] ring-2 ring-[#7c3aed]/20 shadow-lg shadow-[#7c3aed]/10',
      iconBg: 'bg-[#ede9fe] text-[#6d28d9]',
      iconSelected: 'bg-[#7c3aed] text-white shadow-md shadow-[#7c3aed]/30',
      tagBg: 'bg-[#f5f3ff] text-[#5b21b6] border-[#ddd6fe]/80',
      dot: '#7c3aed',
    },
  },
  {
    id: 'ia-generative',
    number: '03',
    title: 'IA générative',
    icon: Sparkles,
    description:
      "Développer des solutions basées sur les grands modèles de langage, la recherche augmentée (RAG) et les modèles multimodaux pour exploiter efficacement les connaissances de l'entreprise.",
    keywords: [
      'LLM',
      'VLM',
      'MML',
      'RAG',
      'Fine-tuning et intégration de modèles',
    ],
    theme: {
      dark: false,
      accent: '#0891b2',
      cardBg: 'bg-gradient-to-br from-[#ecfeff] via-white to-white',
      border: 'border-[#a5f3fc]/80 hover:border-[#0891b2]/60',
      selectedRing: 'border-[#0891b2] ring-2 ring-[#0891b2]/20 shadow-lg shadow-[#0891b2]/10',
      iconBg: 'bg-[#cffafe] text-[#0e7490]',
      iconSelected: 'bg-[#0891b2] text-white shadow-md shadow-[#0891b2]/30',
      tagBg: 'bg-[#ecfeff] text-[#155e75] border-[#a5f3fc]/80',
      dot: '#0891b2',
    },
  },
  {
    id: 'ia-agentique',
    number: '04',
    title: 'IA agentique & orchestration',
    icon: Bot,
    description:
      "Concevoir des agents autonomes capables de raisonner, d'utiliser des outils, de collaborer et d'exécuter des processus métier avec une supervision adaptée.",
    keywords: [
      'Agents IA',
      'Agentique IA',
      'Orchestration multi-agents',
      'Automatisation intelligente des processus',
      "Intégration d'agents aux systèmes métiers",
    ],
    theme: {
      dark: false,
      accent: '#d97706',
      cardBg: 'bg-gradient-to-br from-[#fffbeb] via-white to-white',
      border: 'border-[#fde68a]/90 hover:border-[#d97706]/60',
      selectedRing: 'border-[#d97706] ring-2 ring-[#d97706]/20 shadow-lg shadow-[#d97706]/10',
      iconBg: 'bg-[#fef3c7] text-[#b45309]',
      iconSelected: 'bg-[#d97706] text-white shadow-md shadow-[#d97706]/30',
      tagBg: 'bg-[#fffbeb] text-[#92400e] border-[#fde68a]/90',
      dot: '#d97706',
    },
  },
  {
    id: 'ia-conversationnelle',
    number: '05',
    title: 'IA conversationnelle & vocale',
    icon: PhoneCall,
    description:
      'Déployer des assistants téléphoniques intelligents capables de répondre aux appels, qualifier les demandes, orienter les interlocuteurs, gérer les rendez-vous et automatiser les interactions avec les clients, 24h/24.',
    keywords: [
      'Assistants téléphoniques IA',
      'Agents vocaux intelligents',
      'Automatisation des appels entrants et sortants',
      'Standard téléphonique intelligent',
      'Qualification et routage des appels',
      'Chatbots et assistants conversationnels',
      'Prise de rendez-vous et gestion automatisée des demandes',
    ],
    theme: {
      dark: false,
      accent: '#e11d48',
      cardBg: 'bg-gradient-to-br from-[#fff1f2] via-white to-white',
      border: 'border-[#fecdd3]/90 hover:border-[#e11d48]/60',
      selectedRing: 'border-[#e11d48] ring-2 ring-[#e11d48]/20 shadow-lg shadow-[#e11d48]/10',
      iconBg: 'bg-[#ffe4e6] text-[#be123c]',
      iconSelected: 'bg-[#e11d48] text-white shadow-md shadow-[#e11d48]/30',
      tagBg: 'bg-[#fff1f2] text-[#9f1239] border-[#fecdd3]/90',
      dot: '#e11d48',
    },
  },
  {
    id: 'developpement-digital',
    number: '06',
    title: 'Développement digital',
    icon: Code2,
    description:
      'Concevoir et développer des sites web, applications mobiles, plateformes métiers et systèmes interconnectés répondant aux besoins opérationnels des entreprises.',
    keywords: [
      'Sites web',
      'Applications web et mobiles',
      'Plateformes métiers',
      'Développement API',
      "Intégration de systèmes d'information",
    ],
    theme: {
      dark: false,
      accent: '#059669',
      cardBg: 'bg-gradient-to-br from-[#ecfdf5] via-white to-white',
      border: 'border-[#a7f3d0]/90 hover:border-[#059669]/60',
      selectedRing: 'border-[#059669] ring-2 ring-[#059669]/20 shadow-lg shadow-[#059669]/10',
      iconBg: 'bg-[#d1fae5] text-[#047857]',
      iconSelected: 'bg-[#059669] text-white shadow-md shadow-[#059669]/30',
      tagBg: 'bg-[#ecfdf5] text-[#065f46] border-[#a7f3d0]/90',
      dot: '#059669',
    },
  },
  {
    id: 'conseil-formation',
    number: '07',
    title: 'Conseil & formation',
    icon: Compass,
    description:
      'Accompagner les organisations dans leur transformation numérique, la définition de leur stratégie IA et la montée en compétences de leurs équipes.',
    keywords: [
      'Conseil en transformation digitale',
      'Formation IA en entreprise',
      "Accompagnement à l'adoption de l'IA",
      'Audit et cadrage de projets numériques',
    ],
    theme: {
      dark: true,
      accent: '#2f80ed',
      cardBg: 'bg-gradient-to-r from-[#25204d] via-[#1f1b44] to-[#172554]',
      border: 'border-white/10 hover:border-[#60a5fa]/60',
      selectedRing: 'border-[#60a5fa] ring-2 ring-[#60a5fa]/30 shadow-xl shadow-[#25204d]/25',
      iconBg: 'bg-white/10 text-[#93c5fd]',
      iconSelected: 'bg-[#2f80ed] text-white shadow-md shadow-[#2f80ed]/40',
      tagBg: 'bg-white/[0.08] text-white/90 border-white/15',
      dot: '#25204d',
    },
  },
]

export default function Contact() {
  const [selectedDomains, setSelectedDomains] = useState<string[]>([
    interventionDomains[0].title,
  ])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const toggleDomain = (title: string) => {
    setSelectedDomains((prev) => {
      if (prev.includes(title)) {
        return prev.length > 1 ? prev.filter((item) => item !== title) : prev
      }
      return [...prev, title]
    })
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const domainsLabel = selectedDomains.join(', ')
    const mailSubject = encodeURIComponent(
      `[AVLYTECH] ${domainsLabel} — ${name || 'Nouveau brief'}`
    )
    const mailBody = encodeURIComponent(
      `Nom : ${name}\nEmail : ${email}\nDomaines d'intervention : ${domainsLabel}\n\nMessage :\n${message}`
    )
    window.location.href = `mailto:contact@avlytech.fr?subject=${mailSubject}&body=${mailBody}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#f6f8ff] text-[#0b0e1a] px-6">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Structured Domaines d'intervention */}
        <div className="space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#d8ecff] text-[#2f80ed] text-[11px] font-bold uppercase tracking-[0.14em]">
                Domaines d&apos;intervention
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-title font-bold tracking-tight leading-[1.08] text-[#0b0e1a]">
                Une maîtrise complète sur toute votre chaîne de valeur numérique.
              </h2>
              <p className="text-[#4a5065] text-base md:text-lg leading-relaxed">
                Sélectionnez un ou plusieurs pôles d&apos;expertise ci-dessous pour composer
                directement votre brief projet.
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 self-start lg:self-end bg-white border border-[#25204d]/10 rounded-full px-4 py-2 text-xs font-semibold text-[#4a5065] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#2f80ed]" />
              <span>
                {selectedDomains.length}{' '}
                {selectedDomains.length > 1 ? 'domaines sélectionnés' : 'domaine sélectionné'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interventionDomains.map((domain, idx) => {
              const Icon = domain.icon
              const isSelected = selectedDomains.includes(domain.title)
              const isLastFullRow = idx === interventionDomains.length - 1
              const { theme } = domain

              return (
                <motion.button
                  key={domain.id}
                  type="button"
                  onClick={() => toggleDomain(domain.title)}
                  aria-pressed={isSelected}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.42, delay: idx * 0.05 }}
                  className={`group relative overflow-hidden text-left rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl ${
                    theme.cardBg
                  } ${isLastFullRow ? 'md:col-span-2 lg:col-span-3' : ''} ${
                    isSelected ? theme.selectedRing : `${theme.border} shadow-sm`
                  }`}
                >
                  {/* Signature Colored Top Accent Bar */}
                  <div
                    className="h-1.5 w-full shrink-0 transition-opacity"
                    style={{ backgroundColor: theme.accent }}
                  />

                  {/* Subtle Decorative Corner Halo */}
                  <div
                    className="absolute -right-12 -top-12 w-36 h-36 rounded-full blur-3xl opacity-15 group-hover:opacity-25 transition-opacity pointer-events-none"
                    style={{ backgroundColor: theme.accent }}
                  />

                  <div
                    className={`relative z-10 p-6 sm:p-7 w-full flex-1 flex flex-col justify-between ${
                      isLastFullRow ? '' : 'gap-6'
                    }`}
                  >
                    <div
                      className={
                        isLastFullRow
                          ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center w-full'
                          : 'space-y-5 w-full'
                      }
                    >
                      <div className={isLastFullRow ? 'lg:col-span-6 space-y-4' : 'space-y-4'}>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105 ${
                                isSelected ? theme.iconSelected : theme.iconBg
                              }`}
                            >
                              <Icon size={21} strokeWidth={1.8} />
                            </div>
                            <div>
                              <span
                                className={`block text-[10px] font-bold uppercase tracking-[0.2em] ${
                                  theme.dark ? 'text-[#93c5fd]' : 'text-[#4a5065]/65'
                                }`}
                              >
                                Expertise {domain.number}
                              </span>
                              <h3
                                className={`font-title font-bold text-lg sm:text-[19px] leading-snug ${
                                  theme.dark ? 'text-white' : 'text-[#0b0e1a]'
                                }`}
                              >
                                {domain.title}
                              </h3>
                            </div>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shrink-0 transition-all border ${
                              isSelected
                                ? theme.dark
                                  ? 'bg-[#2f80ed] border-[#2f80ed] text-white'
                                  : 'text-white border-transparent'
                                : theme.dark
                                  ? 'bg-white/5 border-white/15 text-white/50 group-hover:text-white'
                                  : 'bg-white/80 border-[#25204d]/10 text-[#4a5065]/70 group-hover:border-[#25204d]/25'
                            }`}
                            style={
                              isSelected && !theme.dark
                                ? { backgroundColor: theme.accent }
                                : undefined
                            }
                          >
                            {isSelected ? (
                              <>
                                <Check size={11} strokeWidth={3} />
                                <span>Actif</span>
                              </>
                            ) : (
                              <span>Choisir</span>
                            )}
                          </span>
                        </div>

                        <p
                          className={`text-sm leading-relaxed ${
                            theme.dark ? 'text-gray-200/90 font-light' : 'text-[#4a5065]'
                          }`}
                        >
                          {domain.description}
                        </p>
                      </div>

                      <div
                        className={
                          isLastFullRow
                            ? 'lg:col-span-6 lg:border-l lg:border-white/15 lg:pl-8 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/10'
                            : `pt-4 border-t ${theme.dark ? 'border-white/10' : 'border-[#25204d]/8'}`
                        }
                      >
                        <ul className="flex flex-wrap gap-1.5">
                          {domain.keywords.map((keyword) => (
                            <li
                              key={keyword}
                              className={`text-[11px] font-medium border rounded-lg px-2.5 py-1 leading-tight transition-colors ${theme.tagBg}`}
                            >
                              {keyword}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Contact Details & Brief Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start pt-8 border-t border-[#25204d]/10">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#d8ecff] text-[#2f80ed] text-[11px] font-bold uppercase tracking-[0.14em]">
                Contact
              </span>
              <h2 className="text-3xl md:text-4xl font-title font-bold tracking-tight leading-[1.1] text-[#0b0e1a]">
                Parlons de votre prochain projet.
              </h2>
              <p className="text-[#4a5065] text-base leading-relaxed">
                Cybersécurité, Intelligence Artificielle, développement digital ou conseil :
                échangez directement avec notre direction à Paris.
              </p>
            </div>

            <div className="space-y-4 pt-1">
              <a
                href="mailto:contact@avlytech.fr"
                className="flex items-center gap-4 text-[#0b0e1a] hover:text-[#2f80ed] transition"
              >
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm border border-[#25204d]/5 flex items-center justify-center text-[#2f80ed]">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
                    Email
                  </p>
                  <p className="font-semibold text-sm md:text-base">contact@avlytech.fr</p>
                </div>
              </a>

              <a
                href="tel:+33658584843"
                className="flex items-center gap-4 text-[#0b0e1a] hover:text-[#2f80ed] transition"
              >
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm border border-[#25204d]/5 flex items-center justify-center text-[#2f80ed]">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
                    Téléphone
                  </p>
                  <p className="font-semibold text-sm md:text-base">+33 6 58 58 48 43</p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-[#0b0e1a]">
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm border border-[#25204d]/5 flex items-center justify-center text-[#2f80ed]">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
                    Bureaux
                  </p>
                  <p className="font-semibold text-sm md:text-base">Paris, France</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="https://wa.me/33658584843"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#25204d] hover:bg-[#2f80ed] text-white px-6 py-3.5 rounded-full font-title font-semibold text-sm transition-all shadow-md"
              >
                <MessageCircle size={18} />
                Discuter sur WhatsApp
              </a>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-8 sm:p-10 shadow-xl shadow-[#25204d]/5 border border-[#25204d]/5">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="rounded-xl bg-[#f6f8ff] border border-[#25204d]/8 px-4 py-3.5 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#4a5065]">
                  Domaines sélectionnés ({selectedDomains.length})
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedDomains.map((title) => {
                    const matched = interventionDomains.find((d) => d.title === title)
                    return (
                      <span
                        key={title}
                        className="inline-flex items-center gap-1.5 bg-white border border-[#25204d]/10 rounded-full px-3 py-1 text-xs font-semibold text-[#0b0e1a] shadow-2xs"
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: matched?.theme.dot ?? '#2f80ed' }}
                        />
                        {title}
                      </span>
                    )
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#4a5065] mb-2"
                  >
                    Votre Nom
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex. Jean Dupont"
                    className="w-full rounded-xl bg-[#f6f8ff] border border-gray-200 px-4 py-3.5 outline-none focus:border-[#2f80ed] focus:bg-white transition-colors text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#4a5065] mb-2"
                  >
                    Email Professionnel
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nom@entreprise.com"
                    className="w-full rounded-xl bg-[#f6f8ff] border border-gray-200 px-4 py-3.5 outline-none focus:border-[#2f80ed] focus:bg-white transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#4a5065] mb-2"
                >
                  Votre besoin
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Décrivez vos objectifs, contraintes techniques ou délais envisagés..."
                  className="w-full rounded-xl bg-[#f6f8ff] border border-gray-200 px-4 py-3.5 outline-none focus:border-[#2f80ed] focus:bg-white transition-colors text-sm resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="bg-[#25204d] hover:bg-[#2f80ed] text-white px-8 py-3.5 rounded-full font-title font-semibold text-sm transition-all inline-flex items-center justify-center gap-2.5 cursor-pointer shadow-md"
                >
                  Envoyer le brief
                  <Send size={16} />
                </button>

                {submitted && (
                  <p className="inline-flex items-center gap-2 text-xs text-[#2f80ed] font-semibold">
                    <CheckCircle2 size={16} />
                    Votre messagerie s’ouvre avec votre brief pré-rempli.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
