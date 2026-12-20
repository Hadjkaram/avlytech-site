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
  },
  {
    id: 'intelligence-artificielle',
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
  },
  {
    id: 'ia-generative',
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
  },
  {
    id: 'ia-agentique',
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
  },
  {
    id: 'ia-conversationnelle',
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
  },
  {
    id: 'developpement-digital',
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
  },
  {
    id: 'conseil-formation',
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
        <div className="space-y-10">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#d8ecff] text-[#2f80ed] text-[11px] font-bold uppercase tracking-[0.14em]">
              Domaines d&apos;intervention
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-title font-bold tracking-tight leading-[1.08] text-[#0b0e1a]">
              Une maîtrise complète sur toute votre chaîne de valeur numérique.
            </h2>
            <p className="text-[#4a5065] text-base md:text-lg leading-relaxed">
              Sélectionnez un ou plusieurs domaines d&apos;expertise ci-dessous pour préparer
              votre brief avec nos équipes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {interventionDomains.map((domain, idx) => {
              const Icon = domain.icon
              const isSelected = selectedDomains.includes(domain.title)
              const isLastFullRow = idx === interventionDomains.length - 1

              return (
                <motion.button
                  key={domain.id}
                  type="button"
                  onClick={() => toggleDomain(domain.title)}
                  aria-pressed={isSelected}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`text-left bg-white rounded-xl p-6 border transition-all cursor-pointer flex flex-col justify-between gap-5 ${
                    isLastFullRow ? 'md:col-span-2 lg:col-span-3' : ''
                  } ${
                    isSelected
                      ? 'border-[#2f80ed] ring-1 ring-[#2f80ed] shadow-md shadow-[#25204d]/5'
                      : 'border-[#25204d]/10 hover:border-[#2f80ed]/50 shadow-sm'
                  }`}
                >
                  <div
                    className={
                      isLastFullRow
                        ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start w-full'
                        : 'space-y-4 w-full'
                    }
                  >
                    <div className={isLastFullRow ? 'lg:col-span-6 space-y-3' : 'space-y-3'}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? 'bg-[#2f80ed] text-white'
                                : 'bg-[#f6f8ff] text-[#25204d]'
                            }`}
                          >
                            <Icon size={20} strokeWidth={1.75} />
                          </div>
                          <h3 className="font-title font-bold text-lg text-[#0b0e1a] leading-snug">
                            {domain.title}
                          </h3>
                        </div>

                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors mt-0.5 ${
                            isSelected
                              ? 'bg-[#2f80ed] border-[#2f80ed] text-white'
                              : 'border-[#25204d]/20 bg-white text-transparent'
                          }`}
                        >
                          <Check size={13} strokeWidth={2.5} />
                        </span>
                      </div>

                      <p className="text-sm text-[#4a5065] leading-relaxed">
                        {domain.description}
                      </p>
                    </div>

                    <div
                      className={
                        isLastFullRow
                          ? 'lg:col-span-6 lg:border-l lg:border-gray-100 lg:pl-6 pt-3 lg:pt-0 border-t lg:border-t-0 border-gray-100'
                          : 'pt-4 border-t border-gray-100'
                      }
                    >
                      <ul className="flex flex-wrap gap-1.5">
                        {domain.keywords.map((keyword) => (
                          <li
                            key={keyword}
                            className="text-[11px] font-medium text-[#4a5065] bg-[#f6f8ff] border border-[#25204d]/8 rounded-md px-2.5 py-1 leading-tight"
                          >
                            {keyword}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Contact Details & Brief Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start pt-4 border-t border-[#25204d]/10">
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
              <div className="rounded-xl bg-[#f6f8ff] border border-[#25204d]/8 px-4 py-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#4a5065] mb-1">
                  Domaines sélectionnés ({selectedDomains.length})
                </p>
                <p className="text-sm font-semibold text-[#0b0e1a]">
                  {selectedDomains.join(' • ')}
                </p>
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
