'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

const heroSlides = [
  {
    id: '01',
    tabLabel: 'Cybersécurité',
    eyebrow: 'CYBERSÉCURITÉ & PROTECTION',
    line1: 'Sécuriser vos systèmes,',
    line2: 'de l’infrastructure',
    highlight: 'à la donnée critique',
    ctaLabel: 'Découvrir',
    ctaHref: '#expertises',
  },
  {
    id: '02',
    tabLabel: 'Intelligence Artificielle',
    eyebrow: 'IA GÉNÉRATIVE, AGENTIQUE & VOCALE',
    line1: 'Déployer l’IA en entreprise,',
    line2: 'des modèles métiers',
    highlight: 'aux agents autonomes',
    ctaLabel: 'Explorer l’IA',
    ctaHref: '#domaines',
  },
  {
    id: '03',
    tabLabel: 'Développement & Conseil',
    eyebrow: 'INGÉNIERIE DIGITALE & CONSEIL',
    line1: 'Accélérer votre croissance,',
    line2: 'de la stratégie',
    highlight: 'à la mise en production',
    ctaLabel: 'Parler à un consultant',
    ctaHref: '#contact',
  },
]

const flagshipPillars = [
  {
    number: '01',
    title: 'Cybersécurité',
    summary:
      'Audits de sécurité, durcissement applicatif, protection des infrastructures et des données critiques.',
    detail: 'Audit · Infrastructures · Données',
    accent: '#4ec1cf',
    bg: 'bg-[#0c242c] hover:bg-[#10303a]',
    href: '#domaines',
  },
  {
    number: '02',
    title: 'Intelligence Artificielle',
    summary:
      'Machine Learning, Deep Learning, LLM, RAG, agents autonomes, orchestration multi-agents et assistants vocaux 24h/24.',
    detail: 'ML · RAG · Agents IA · Voix',
    accent: '#e67e22',
    bg: 'bg-[#0f2930] hover:bg-[#14353e]',
    href: '#domaines',
  },
  {
    number: '03',
    title: 'Développement & Conseil',
    summary:
      'Sites web, applications mobiles, plateformes métiers, APIs, transformation digitale et formation IA en entreprise.',
    detail: 'Web & Apps · API · Stratégie · Formation',
    accent: '#25a87a',
    bg: 'bg-[#0d2b28] hover:bg-[#123834]',
    href: '#domaines',
  },
]

const methodologySteps = [
  {
    number: '01',
    name: 'Diagnose',
    label: 'DIAGNOSE',
    angle: -90,
    description:
      'Audit complet de vos infrastructures, vulnérabilités, données et processus pour identifier les leviers prioritaires.',
  },
  {
    number: '02',
    name: 'Strategize',
    label: 'STRATEGIZE',
    angle: -30,
    description:
      'Définition de la feuille de route cybersécurité, IA et digitale alignée sur vos objectifs métier et votre ROI.',
  },
  {
    number: '03',
    name: 'Design',
    label: 'DESIGN',
    angle: 30,
    description:
      'Architecture technique, gouvernance des données, conception des workflows d’agents et des interfaces utilisateurs.',
  },
  {
    number: '04',
    name: 'Build',
    label: 'BUILD',
    angle: 90,
    description:
      'Développement des modèles IA, pipelines RAG, agents vocaux, applications web/mobiles et dispositifs de sécurité.',
  },
  {
    number: '05',
    name: 'Deploy',
    label: 'DEPLOY',
    angle: 150,
    description:
      'Intégration sécurisée dans votre système d’information, mise en production contrôlée et formation de vos équipes.',
  },
  {
    number: '06',
    name: 'Optimize',
    label: 'OPTIMIZE',
    angle: 210,
    description:
      'Mesure continue des performances, supervision des agents et amélioration permanente de votre avance technologique.',
  },
]

const interventionDomains = [
  {
    number: '01',
    title: 'Cybersécurité',
    accent: '#148596',
    description:
      'Sécuriser les infrastructures, les applications et les données grâce à des audits, des analyses de vulnérabilités et des stratégies de protection adaptées aux enjeux des organisations.',
    services: [
      'Audit de sécurité',
      'Audit applicatif',
      'Sécurité des infrastructures',
      'Protection des données',
    ],
  },
  {
    number: '02',
    title: 'Intelligence artificielle',
    accent: '#e67e22',
    description:
      "Concevoir des modèles intelligents capables d'analyser, de prédire, de reconnaître et d'automatiser des tâches complexes à partir des données.",
    services: [
      'Machine Learning',
      'Deep Learning',
      'PyTorch',
      'YOLO',
      'Conception et entraînement de modèles IA',
    ],
  },
  {
    number: '03',
    title: 'IA générative',
    accent: '#1e8e68',
    description:
      "Développer des solutions basées sur les grands modèles de langage, la recherche augmentée (RAG) et les modèles multimodaux pour exploiter efficacement les connaissances de l'entreprise.",
    services: [
      'LLM',
      'VLM',
      'MML',
      'RAG',
      'Fine-tuning et intégration de modèles',
    ],
  },
  {
    number: '04',
    title: 'IA agentique & orchestration',
    accent: '#e67e22',
    description:
      "Concevoir des agents autonomes capables de raisonner, d'utiliser des outils, de collaborer et d'exécuter des processus métier avec une supervision adaptée.",
    services: [
      'Agents IA',
      'Agentique IA',
      'Orchestration multi-agents',
      'Automatisation intelligente des processus',
      "Intégration d'agents aux systèmes métiers",
    ],
  },
  {
    number: '05',
    title: 'IA conversationnelle & vocale',
    accent: '#148596',
    description:
      'Déployer des assistants téléphoniques intelligents capables de répondre aux appels, qualifier les demandes, orienter les interlocuteurs, gérer les rendez-vous et automatiser les interactions avec les clients, 24h/24.',
    services: [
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
    number: '06',
    title: 'Développement digital',
    accent: '#1e8e68',
    description:
      'Concevoir et développer des sites web, applications mobiles, plateformes métiers et systèmes interconnectés répondant aux besoins opérationnels des entreprises.',
    services: [
      'Sites web',
      'Applications web et mobiles',
      'Plateformes métiers',
      'Développement API',
      "Intégration de systèmes d'information",
    ],
  },
  {
    number: '07',
    title: 'Conseil & formation',
    accent: '#0c242c',
    description:
      'Accompagner les organisations dans leur transformation numérique, la définition de leur stratégie IA et la montée en compétences de leurs équipes.',
    services: [
      'Conseil en transformation digitale',
      'Formation IA en entreprise',
      "Accompagnement à l'adoption de l'IA",
      'Audit et cadrage de projets numériques',
    ],
  },
]

const aboutCommitments = [
  {
    title: 'Sécurité intégrée',
    accent: '#148596',
    desc: 'Protection des infrastructures, des applications et des données dès la conception.',
  },
  {
    title: 'IA orientée résultats',
    accent: '#e67e22',
    desc: 'Modèles, RAG, agents autonomes et assistants vocaux pensés pour un impact mesurable.',
  },
  {
    title: 'Accompagnement global',
    accent: '#1e8e68',
    desc: 'Un partenaire unique du conseil stratégique jusqu’au déploiement et à la formation.',
  },
]

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  }
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, startAngle)
  const end = polarToCartesian(cx, cy, r, endAngle)
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1'
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [])

  const currentSlide = heroSlides[activeSlide]
  const currentStep = methodologySteps[activeStep]
  const nextStepAngle =
    activeStep < methodologySteps.length - 1
      ? methodologySteps[activeStep + 1].angle
      : methodologySteps[0].angle + 360

  return (
    <main className="min-h-screen bg-white text-[#0c242c] font-sans selection:bg-[#e67e22] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* HERO SECTION (Deep Dark Turquoise-Teal + Orange & Green Accents) */}
      <section
        id="accueil"
        className="relative pt-36 md:pt-44 pb-16 md:pb-20 px-6 bg-[#0c242c] text-white min-h-[82vh] flex flex-col justify-between border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center py-8 md:py-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="max-w-4xl space-y-8"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-[2px] bg-[#e67e22]" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6dc4cf]">
                  {currentSlide.eyebrow}
                </p>
              </div>

              <h1 className="text-4xl sm:text-6xl md:text-7xl font-title font-extrabold tracking-[-0.03em] leading-[1.03]">
                {currentSlide.line1} <br />
                {currentSlide.line2} <br />
                <span className="text-[#e67e22]">{currentSlide.highlight}</span>
              </h1>

              <div className="pt-2">
                <a
                  href={currentSlide.ctaHref}
                  className="inline-block bg-[#e67e22] hover:bg-[#1e8e68] text-white px-7 py-3.5 text-xs font-semibold tracking-wide transition-colors"
                >
                  {currentSlide.ctaLabel} →
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Interactive Slide Progress Strip (01 / 03) */}
        <div className="max-w-7xl mx-auto w-full pt-10 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
            <div className="text-xs font-mono tracking-widest text-[#7faab3] shrink-0">
              <span className="text-white font-semibold">{currentSlide.id}</span> / 03
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 flex-1 max-w-3xl">
              {heroSlides.map((slide, index) => {
                const isActive = index === activeSlide
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    className="text-left group cursor-pointer space-y-2.5"
                  >
                    <div className="h-[2px] w-full bg-white/15 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          isActive ? 'w-full bg-[#e67e22]' : 'w-0 bg-[#25a87a] group-hover:w-1/2'
                        }`}
                      />
                    </div>
                    <p
                      className={`text-xs font-medium transition-colors ${
                        isActive ? 'text-white' : 'text-[#7faab3] group-hover:text-white'
                      }`}
                    >
                      {slide.tabLabel}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* NOS EXPERTISES — Pure White Section */}
      <section id="expertises" className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-6 h-[2px] bg-[#e67e22]" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#148596]">
                  Nos expertises
                </p>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-title font-extrabold tracking-[-0.03em] leading-[1.03] text-[#0c242c]">
                Une approche intégrée de la transformation.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-2 space-y-3 lg:text-right">
              <p className="text-base text-[#3e5c63]">
                Sept expertises, un seul système de performance.
              </p>
              <a
                href="#domaines"
                className="inline-block text-sm font-semibold text-[#148596] hover:text-[#e67e22] transition-colors"
              >
                Voir l&apos;approche complète →
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {flagshipPillars.map((pillar, idx) => (
              <motion.a
                key={pillar.number}
                href={pillar.href}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group ${pillar.bg} text-white p-8 md:p-10 min-h-[340px] flex flex-col justify-between border-t-4 transition-colors`}
                style={{ borderTopColor: pillar.accent }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-mono font-bold"
                    style={{ color: pillar.accent }}
                  >
                    {pillar.number}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#9cc2c9]">
                    {pillar.detail}
                  </span>
                </div>

                <div className="space-y-4">
                  <h3 className="font-title font-bold text-2xl sm:text-3xl tracking-tight text-white group-hover:text-[#e67e22] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#c6dfe4] leading-relaxed font-light">
                    {pillar.summary}
                  </p>
                  <p className="text-xs font-semibold text-white pt-2">
                    Explorer →
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* NOTRE MÉTHODOLOGIE — Avlytech System™ (Deep Turquoise-Teal) */}
      <section id="methodologie" className="py-24 md:py-32 px-6 bg-[#0c242c] text-white">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-6 h-[2px] bg-[#e67e22]" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6dc4cf]">
                  Notre méthodologie
                </p>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-title font-extrabold tracking-[-0.03em] leading-[1.03]">
                Avlytech System™ <br />
                <span className="text-[#e67e22]">
                  De la stratégie à la performance.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-6 lg:pt-6">
              <p className="text-base text-[#c6dfe4] leading-relaxed font-light">
                Six étapes, un cycle continu. Chaque mission part d&apos;un diagnostic et se
                termine par une mesure — puis le système recommence, plus vite.
              </p>
              <a
                href="#contact"
                className="inline-block border border-[#4ec1cf]/45 hover:border-[#e67e22] hover:bg-[#e67e22] text-white px-6 py-3.5 text-xs font-semibold tracking-wide transition-colors"
              >
                Demander un diagnostic →
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            {/* Left Circular Orbit Diagram */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[440px] aspect-square">
                <svg viewBox="0 0 420 420" className="w-full h-full overflow-visible">
                  {/* Outer thin turquoise guide circle */}
                  <circle
                    cx="210"
                    cy="210"
                    r="160"
                    fill="none"
                    stroke="rgba(78, 193, 207, 0.28)"
                    strokeWidth="1"
                  />
                  {/* Inner dashed green circle */}
                  <circle
                    cx="210"
                    cy="210"
                    r="96"
                    fill="none"
                    stroke="rgba(37, 168, 122, 0.35)"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                  {/* Active orange arc */}
                  <path
                    d={describeArc(210, 210, 160, currentStep.angle, nextStepAngle)}
                    fill="none"
                    stroke="#e67e22"
                    strokeWidth="2.5"
                  />

                  <text
                    x="210"
                    y="202"
                    textAnchor="middle"
                    fill="#e67e22"
                    fontSize="12"
                    fontFamily="monospace"
                    fontWeight="700"
                  >
                    {currentStep.number}
                  </text>
                  <text
                    x="210"
                    y="224"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="17"
                    fontWeight="700"
                    fontFamily="var(--font-outfit), sans-serif"
                  >
                    {currentStep.name}
                  </text>

                  {methodologySteps.map((step, index) => {
                    const nodePos = polarToCartesian(210, 210, 160, step.angle)
                    const labelPos = polarToCartesian(210, 210, 195, step.angle)
                    const isSelected = index === activeStep

                    return (
                      <g
                        key={step.number}
                        onClick={() => setActiveStep(index)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={nodePos.x}
                          cy={nodePos.y}
                          r="22"
                          fill={isSelected ? '#e67e22' : '#11303a'}
                          stroke={isSelected ? '#e67e22' : 'rgba(78, 193, 207, 0.4)'}
                          strokeWidth="1.5"
                        />
                        <text
                          x={nodePos.x}
                          y={nodePos.y + 4}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="11"
                          fontFamily="monospace"
                          fontWeight="700"
                        >
                          {step.number}
                        </text>
                        <text
                          x={labelPos.x}
                          y={labelPos.y + 3}
                          textAnchor="middle"
                          fill={isSelected ? '#ffffff' : '#7faab3'}
                          fontSize="10"
                          fontWeight="600"
                          letterSpacing="1.6"
                        >
                          {step.label}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>
            </div>

            {/* Right Interactive 6-Step List */}
            <div className="lg:col-span-6 divide-y divide-white/10 border-y border-white/10">
              {methodologySteps.map((step, index) => {
                const isSelected = index === activeStep
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    onMouseEnter={() => setActiveStep(index)}
                    className="w-full text-left py-6 flex items-start gap-6 cursor-pointer transition-colors"
                  >
                    <span
                      className={`text-xs font-mono font-bold pt-1.5 transition-colors ${
                        isSelected ? 'text-[#e67e22]' : 'text-[#5b8c96]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <div className="space-y-2 flex-1">
                      <h3
                        className={`font-title font-bold text-2xl tracking-tight transition-colors ${
                          isSelected ? 'text-white' : 'text-[#7faab3] hover:text-white'
                        }`}
                      >
                        {step.name}
                      </h3>
                      {isSelected && (
                        <p className="text-sm text-[#c6dfe4] leading-relaxed font-light">
                          {step.description}
                        </p>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* DOMAINES D'INTERVENTION — Soft White-Turquoise Editorial List */}
      <section id="domaines" className="py-24 md:py-32 px-6 bg-[#f2f8f8]">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-6 h-[2px] bg-[#e67e22]" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#148596]">
                  Domaines d&apos;intervention
                </p>
              </div>
              <h2 className="text-4xl sm:text-5xl font-title font-extrabold tracking-[-0.03em] leading-[1.04] text-[#0c242c]">
                Une maîtrise complète sur toute votre chaîne de valeur numérique.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:text-right">
              <p className="text-base text-[#3e5c63]">
                Du conseil stratégique au déploiement en production, sept pôles complémentaires.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#0c242c]/12 border-y border-[#0c242c]/12">
            {interventionDomains.map((domain) => (
              <div
                key={domain.number}
                className="py-9 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span
                    className="text-xs font-mono font-bold"
                    style={{ color: domain.accent }}
                  >
                    {domain.number}
                  </span>
                  <h3 className="font-title font-bold text-2xl tracking-tight text-[#0c242c]">
                    {domain.title}
                  </h3>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <p className="text-[#0c242c] text-base leading-relaxed">
                    {domain.description}
                  </p>
                  <p className="text-sm text-[#3e5c63] leading-relaxed">
                    {domain.services.join('  /  ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* À PROPOS — Pure White */}
      <section id="apropos" className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[2px] bg-[#1e8e68]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#148596]">
                À propos d&apos;Avlytech
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-title font-extrabold tracking-[-0.03em] leading-[1.05] text-[#0c242c]">
              Des bases solides pour votre sécurité, votre IA et vos produits numériques.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-5 text-base md:text-lg text-[#3e5c63] leading-relaxed">
              <p>
                Chez <strong className="text-[#0c242c] font-semibold">AVLYTECH</strong>, nous
                sommes convaincus que la performance durable repose sur des fondations
                technologiques irréprochables. Basée à Paris, notre équipe réunit cybersécurité,
                intelligence artificielle et ingénierie digitale sous un même toit.
              </p>
              <p>
                Nous évitons de compliquer les choses. Nous privilégions la clarté, la sécurité
                mesurable, l&apos;adoption rapide par vos équipes et la valeur à long terme.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-[#0c242c]/10">
              {aboutCommitments.map((item) => (
                <div
                  key={item.title}
                  className="space-y-2 pt-3 border-t-2"
                  style={{ borderTopColor: item.accent }}
                >
                  <p className="font-title font-bold text-base text-[#0c242c]">{item.title}</p>
                  <p className="text-sm text-[#3e5c63] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCHAINE ÉTAPE — Deep Turquoise-Teal CTA Band */}
      <section className="py-24 md:py-32 px-6 bg-[#0c242c] text-white">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="space-y-5 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[2px] bg-[#e67e22]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6dc4cf]">
                Prochaine étape
              </p>
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-title font-extrabold tracking-[-0.03em] leading-[1.02]">
              Votre prochaine phase de croissance <br />
              <span className="text-[#e67e22]">commence maintenant.</span>
            </h2>
          </div>

          <div className="pt-10 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <p className="text-base text-[#c6dfe4] leading-relaxed font-light max-w-xl">
              Parlons de vos ambitions, de vos défis et des opportunités que la cybersécurité,
              l&apos;IA, l&apos;automatisation et le digital peuvent créer pour votre entreprise.
            </p>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href="#contact"
                className="bg-[#e67e22] hover:bg-white hover:text-[#0c242c] text-white px-7 py-4 text-xs font-semibold tracking-wide transition-colors"
              >
                Parler à un consultant →
              </a>
              <a
                href="#contact"
                className="border border-[#25a87a] hover:bg-[#1e8e68] text-white px-7 py-4 text-xs font-semibold tracking-wide transition-colors"
              >
                Demander un diagnostic →
              </a>
            </div>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  )
}
