'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import CybersecuritySection from '@/components/CybersecuritySection'
import AiSection from '@/components/AiSection'
import DevelopmentSection from '@/components/DevelopmentSection'
import ConsultingSection from '@/components/ConsultingSection'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Brain,
  Code2,
  Compass,
} from 'lucide-react'

const trustLogos = [
  { src: '/monetique+.jpeg', alt: 'Monétique+' },
  { src: '/MS.png', alt: 'Ministère de la Santé' },
  { src: '/MSI.png', alt: "Ministère de la Sécurité et de l'Intérieur" },
]

const pillarCards = [
  {
    number: '01',
    icon: ShieldCheck,
    title: 'Cybersécurité',
    summary:
      'Protégez votre réputation, sécurisez vos données critiques et transformez la sécurité en argument commercial.',
    href: '#cybersecurite',
    accent: 'from-[#1a5b6e] to-[#2d8299]',
  },
  {
    number: '02',
    icon: Brain,
    title: 'Intelligence Artificielle',
    summary:
      'Formation des équipes, création d’agents IA autonomes et conception de systèmes IA souverains en entreprise.',
    href: '#ia',
    accent: 'from-[#4a148c] to-[#7b2cbf]',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Sites & Applications',
    summary:
      'Plateformes web ultra-rapides, applications mobiles iOS/Android et outils métiers conçus pour la performance.',
    href: '#developpement',
    accent: 'from-[#e67e22] to-[#f39c12]',
  },
  {
    number: '04',
    icon: Compass,
    title: 'Consultance 360°',
    summary:
      'Direction CTO/CISO externalisée, audits stratégiques et accompagnement global sur toute votre feuille de route.',
    href: '#consultance',
    accent: 'from-[#0f172a] to-[#1a5b6e]',
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#0a0f14] font-sans selection:bg-[#1a5b6e] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-36 md:pt-44 pb-24 md:pb-32 px-6 bg-[#070b10] text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-dark pointer-events-none" />
        <div className="absolute top-12 -left-24 w-[480px] h-[480px] bg-[#1a5b6e]/25 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute top-32 right-0 w-[440px] h-[440px] bg-[#e67e22]/15 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[520px] h-[300px] bg-[#4a148c]/20 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="max-w-5xl space-y-8"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.06] border border-white/10 text-xs font-semibold tracking-[0.2em] uppercase text-gray-300">
              <span className="w-2 h-2 rounded-full bg-[#e67e22]" />
              Paris • Cybersécurité • Intelligence Artificielle • Ingénierie Digitale
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-title font-black leading-[0.95] tracking-tight">
              Sécurisez aujourd’hui.{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#5bc0de] via-[#e67e22] to-[#c084fc]">
                Accélérez par l’IA.
              </span>{' '}
              Dominez demain.
            </h1>

            <p className="max-w-2xl text-lg md:text-2xl text-gray-300 font-light leading-relaxed">
              <strong className="text-white font-semibold">AVLYTECH</strong> accompagne les
              entreprises et institutions sur leurs enjeux technologiques critiques : cybersécurité
              de pointe, écosystèmes d’Intelligence Artificielle, développement de sites &
              applications, et consultance stratégique de bout en bout.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 bg-[#e67e22] hover:bg-white hover:text-[#070b10] text-white transition-all px-8 py-4 rounded-full font-title font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#e67e22]/20"
              >
                Démarrer un échange stratégique
                <ArrowUpRight size={18} />
              </a>
              <a
                href="#expertises"
                className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all px-8 py-4 rounded-full font-title font-bold text-sm uppercase tracking-wider"
              >
                Explorer nos expertises
                <ArrowRight size={17} />
              </a>
            </div>
          </motion.div>

          {/* 4-Pillar Overview Cards */}
          <div
            id="expertises"
            className="mt-20 md:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 scroll-mt-28"
          >
            {pillarCards.map((card, index) => {
              const Icon = card.icon
              return (
                <motion.a
                  key={card.title}
                  href={card.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.15 + index * 0.08 }}
                  className="group relative rounded-3xl p-6 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/25 transition-all flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${card.accent} flex items-center justify-center text-white shadow-md`}
                      >
                        <Icon size={20} />
                      </div>
                      <span className="font-title font-black text-xs tracking-[0.2em] text-white/30">
                        {card.number}
                      </span>
                    </div>
                    <h2 className="font-title font-bold text-xl text-white">{card.title}</h2>
                    <p className="text-sm text-gray-400 font-light leading-relaxed">
                      {card.summary}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#e67e22] group-hover:translate-x-1 transition-transform">
                    Découvrir
                    <ArrowRight size={14} />
                  </span>
                </motion.a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bandeau Confiance / Partenaires */}
      <section className="py-12 border-b border-gray-100 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-6">
          <p className="text-center text-[11px] uppercase tracking-[0.28em] text-gray-400 font-bold">
            Exigence éprouvée auprès d’acteurs majeurs & institutionnels
          </p>
        </div>
        <div className="flex">
          <motion.div
            animate={{ x: '-50%' }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="flex flex-nowrap gap-20 items-center px-10"
          >
            {[...trustLogos, ...trustLogos, ...trustLogos, ...trustLogos].map((logo, index) => (
              <div
                key={`${logo.alt}-${index}`}
                className="flex-shrink-0 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={150}
                  height={64}
                  className="h-11 md:h-14 w-auto object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Deep-Dive Sections */}
      <CybersecuritySection />
      <AiSection />
      <DevelopmentSection />
      <ConsultingSection />

      {/* L'Agence & Fondateurs */}
      <section id="agence" className="py-24 md:py-36 bg-[#f7f9fb] px-6 border-t border-gray-200/70">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-8">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#1a5b6e]">
              L’Agence & Direction
            </span>
            <h2 className="text-4xl md:text-6xl font-title font-black tracking-tight uppercase leading-[1.02]">
              L’expertise portée par <br />
              <span className="text-[#1a5b6e]">David Able</span>{' '}
              <span className="text-gray-300">&</span> <br />
              <span className="text-[#e67e22]">Ibrahim Karamoko</span>
            </h2>
            <p className="text-xl text-gray-600 font-light italic border-l-4 border-[#070b10] pl-6">
              Direction bicéphale alliant stratégie CEO et innovation CTO.
            </p>
            <p className="text-base text-gray-600 font-light leading-relaxed max-w-xl">
              Basée à Paris, AVLYTECH réunit vision business et excellence d’ingénierie. Notre
              ambition : rendre accessibles aux dirigeants les standards les plus exigeants de la
              cybersécurité, de l’Intelligence Artificielle et du développement produit — avec un
              interlocuteur unique, engagé sur vos résultats.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-5 md:gap-7">
            <div className="space-y-4">
              <div className="aspect-[3/4] relative overflow-hidden bg-white shadow-xl rounded-2xl border border-gray-200/60">
                <Image
                  src="/DAVIDABLE.jpeg"
                  alt="David ABLE"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-title font-black text-sm md:text-lg uppercase text-[#0a0f14]">
                  David ABLE
                </p>
                <p className="text-[#1a5b6e] text-[10px] md:text-xs font-bold uppercase tracking-[0.18em]">
                  CEO & Stratégie
                </p>
              </div>
            </div>

            <div className="space-y-4 mt-8 md:mt-12">
              <div className="aspect-[3/4] relative overflow-hidden bg-white shadow-xl rounded-2xl border border-gray-200/60">
                <Image
                  src="/IbKARAMOKO.jpg"
                  alt="Ibrahim KARAMOKO"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-title font-black text-sm md:text-lg uppercase text-[#0a0f14]">
                  Ibrahim KARAMOKO
                </p>
                <p className="text-[#e67e22] text-[10px] md:text-xs font-bold uppercase tracking-[0.18em]">
                  CTO & Innovation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  )
}
