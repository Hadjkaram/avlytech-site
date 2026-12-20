'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import {
  ArrowRightCircle,
  ShieldCheck,
  TrendingUp,
  Lightbulb,
  GraduationCap,
  Bot,
  Code2,
  Compass,
  Layers,
  PenTool,
  Share2,
  MessageSquare,
} from 'lucide-react'

const trustLogos = [
  { src: '/monetique+.jpeg', alt: 'Monétique+' },
  { src: '/MS.png', alt: 'Ministère de la Santé' },
  { src: '/MSI.png', alt: "Ministère de la Sécurité et de l'Intérieur" },
]

const serviceCards = [
  {
    icon: ShieldCheck,
    title: 'Cybersécurité & Protection',
    description:
      'Faites de la sécurité votre meilleur argument commercial. Audits offensifs, tests d’intrusion, Zero-Trust et conformité (RGPD, ISO 27001, NIS2) pour protéger vos données et votre chiffre d’affaires.',
  },
  {
    icon: GraduationCap,
    title: 'Formation & Acculturation IA',
    description:
      'Transformez vos dirigeants et équipes en utilisateurs augmentés. Ateliers pratiques par métier, prompt engineering et gouvernance IA pour des gains de productivité mesurables.',
  },
  {
    icon: Bot,
    title: 'Agents IA & IA en Entreprise',
    description:
      'Création d’agents IA autonomes connectés à vos outils (CRM, ERP, support) et conception de votre propre IA d’entreprise privée et souveraine (RAG sécurisé sur vos données internes).',
  },
  {
    icon: Code2,
    title: 'Développement Sites & Apps',
    description:
      'Sites web ultra-rapides, plateformes SaaS et applications mobiles iOS & Android sur mesure, conçus pour la performance, l’ergonomie, la conversion et la sécurité native.',
  },
  {
    icon: Compass,
    title: 'Consultance & Pilotage 360°',
    description:
      'Direction CTO & CISO externalisée, audits stratégiques, feuille de route cybersécurité & IA et accompagnement global pour sécuriser chaque investissement technologique.',
  },
]

const processSteps = [
  {
    icon: Layers,
    title: 'Audit & Découverte',
    description:
      'Nous analysons vos objectifs business, vos vulnérabilités cyber et vos opportunités IA à plus fort retour sur investissement.',
    bg: 'bg-[#fde2cf]',
  },
  {
    icon: PenTool,
    title: 'Stratégie & Conception',
    description:
      'Nous définissons l’architecture sécurisée, les flux et la feuille de route en privilégiant la clarté et la facilité d’adoption.',
    bg: 'bg-[#ece9fe]',
  },
  {
    icon: Share2,
    title: 'Construire & Déployer',
    description:
      'Nous développons vos sites, applications, agents IA et dispositifs de sécurité selon des normes modernes et durables.',
    bg: 'bg-[#ece9fe]',
  },
  {
    icon: MessageSquare,
    title: 'Formation & Assistance',
    description:
      'Nous formons vos équipes, surveillons vos systèmes et faisons évoluer vos solutions à mesure que votre entreprise grandit.',
    bg: 'bg-[#fde2cf]',
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#0b0e1a] font-sans selection:bg-[#2f80ed] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* HERO SECTION (Screenshot 1) */}
      <section
        id="accueil"
        className="relative pt-32 md:pt-40 pb-20 md:pb-28 px-6 bg-gradient-to-br from-[#f6f8ff] via-[#fafbff] to-[#eef2ff] overflow-hidden"
      >
        {/* Soft ambient pastel blobs */}
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#dcd6ff]/35 blur-[110px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#d8ecff]/45 blur-[110px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-7"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#d8ecff] text-[#2f80ed] text-[11px] font-bold uppercase tracking-[0.14em]">
              Bienvenue chez Avlytech
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-[56px] font-title font-bold leading-[1.08] tracking-tight text-[#0b0e1a]">
              Cybersécurité, IA & Digital. Accélérez votre croissance numérique.
            </h1>

            <p className="text-[#4a5065] text-base md:text-lg leading-relaxed max-w-xl">
              AVLYTECH est votre partenaire technologique de référence : nous protégeons vos
              actifs critiques par la cybersécurité, déployons l’Intelligence Artificielle au cœur
              de votre entreprise (formation, agents autonomes, IA privée) et concevons des sites
              et applications performants, appuyés par notre consultance 360°.
            </p>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 bg-[#2d265a] hover:bg-[#2f80ed] text-white px-7 py-3.5 rounded-full font-title font-semibold text-sm transition-all shadow-lg shadow-[#2d265a]/15"
              >
                <span>Commencer</span>
                <ArrowRightCircle size={18} strokeWidth={1.8} />
              </a>
            </div>
          </motion.div>

          {/* Right Concentric Circle Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative w-[300px] h-[300px] sm:w-[410px] sm:h-[410px] md:w-[450px] md:h-[450px] rounded-full border border-dashed border-[#2d265a]/35 p-5 sm:p-7 flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-[#3f3870] p-6 sm:p-8 flex items-center justify-center shadow-2xl shadow-[#25204d]/15">
                <div className="relative w-full h-full rounded-full bg-[#5b5390] overflow-hidden">
                  <Image
                    src="/hero-portrait.jpg"
                    alt="AVLYTECH Innovation & Expertise Digitale"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FLOATING "POURQUOI NOUS CHOISIR" BAR (Screenshot 2) */}
      <section className="relative px-6 bg-gradient-to-b from-[#f1f4ff] from-50% to-white to-50% py-8 md:py-12">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#25204d] text-white rounded-[2rem] shadow-2xl shadow-[#25204d]/15 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-stretch">
            {/* Column 1 */}
            <div className="p-8 md:p-9 lg:border-r lg:border-white/10 flex flex-col justify-center space-y-4">
              <h2 className="font-title font-bold text-2xl leading-snug">
                Pourquoi nous choisir
              </h2>
              <p className="text-sm text-gray-300/90 leading-relaxed font-light">
                Nous combinons cybersécurité stratégique, Intelligence Artificielle pragmatique et
                ingénierie web & mobile pour bâtir des solutions fiables, sécurisées et rentables.
              </p>
            </div>

            {/* Column 2 */}
            <div className="p-8 md:p-9 flex flex-col justify-center space-y-4">
              <ShieldCheck size={34} strokeWidth={1.5} className="text-white" />
              <h3 className="font-title font-bold text-xl leading-snug">
                Sécurité & Sérénité
              </h3>
              <p className="text-sm text-gray-300/90 leading-relaxed font-light">
                Une faille peut stopper votre activité. Nous protégeons votre capital numérique et
                faisons de votre sécurité un véritable accélérateur de confiance commerciale.
              </p>
            </div>

            {/* Column 3 — Elevated Royal Blue Card */}
            <div className="bg-[#2f80ed] text-white rounded-2xl p-8 md:p-9 lg:-my-7 shadow-2xl shadow-[#2f80ed]/35 flex flex-col justify-center space-y-4 relative z-10">
              <TrendingUp size={34} strokeWidth={1.8} className="text-white" />
              <h3 className="font-title font-bold text-xl leading-snug">
                Conçu pour une croissance à long terme
              </h3>
              <p className="text-sm text-white/90 leading-relaxed font-light">
                Formation IA, agents autonomes, IA privée en entreprise et apps évolutives : nos
                solutions s’adaptent à votre croissance et démultiplient votre productivité.
              </p>
            </div>

            {/* Column 4 */}
            <div className="p-8 md:p-9 flex flex-col justify-center space-y-4">
              <Lightbulb size={34} strokeWidth={1.5} className="text-white" />
              <h3 className="font-title font-bold text-xl leading-snug">
                Meilleure stratégie
              </h3>
              <p className="text-sm text-gray-300/90 leading-relaxed font-light">
                Notre consultance 360° aligne dès le premier jour vos priorités commerciales,
                votre sécurité informatique, votre feuille de route IA et vos produits digitaux.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* "À PROPOS DE NOUS" SECTION (Screenshot 3) */}
      <section id="apropos" className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left Soft Peach Circle with AVLYTECH Founders */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col items-center"
          >
            <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full bg-[#f8c6a6] flex items-center justify-center p-6">
              <div className="grid grid-cols-2 gap-4 w-full items-end">
                <div className="bg-white rounded-2xl p-2 shadow-xl -translate-y-3">
                  <div className="aspect-[3/4] relative rounded-xl overflow-hidden">
                    <Image
                      src="/DAVIDABLE.jpeg"
                      alt="David ABLE - CEO & Stratégie"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="pt-2.5 pb-1 px-1 text-center">
                    <p className="font-title font-bold text-xs sm:text-sm text-[#0b0e1a] leading-tight">
                      David ABLE
                    </p>
                    <p className="text-[10px] font-semibold text-[#2f80ed] uppercase tracking-wider mt-0.5">
                      CEO & Stratégie
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-2 shadow-xl translate-y-4">
                  <div className="aspect-[3/4] relative rounded-xl overflow-hidden">
                    <Image
                      src="/IbKARAMOKO.jpg"
                      alt="Ibrahim KARAMOKO - CTO & Innovation"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="pt-2.5 pb-1 px-1 text-center">
                    <p className="font-title font-bold text-xs sm:text-sm text-[#0b0e1a] leading-tight">
                      Ibrahim KARAMOKO
                    </p>
                    <p className="text-[10px] font-semibold text-[#25204d] uppercase tracking-wider mt-0.5">
                      CTO & Innovation
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#d8ecff] text-[#2f80ed] text-[11px] font-bold uppercase tracking-[0.14em]">
              À propos de nous
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-title font-bold tracking-tight leading-[1.1] text-[#0b0e1a]">
              Des bases solides pour votre sécurité, votre IA et vos produits numériques
            </h2>

            <p className="text-[#4a5065] text-base md:text-lg leading-relaxed">
              Chez <strong className="text-[#0b0e1a] font-semibold">AVLYTECH</strong>, nous sommes
              convaincus que la performance durable repose sur des fondations technologiques
              irréprochables. Portée par une direction bicéphale alliant stratégie CEO et
              innovation CTO à Paris, notre équipe conjugue cybersécurité de haut niveau,
              Intelligence Artificielle sur mesure et développement web & mobile.
            </p>

            <p className="text-[#4a5065] text-base md:text-lg leading-relaxed">
              Nous évitons de compliquer les choses. Nous privilégions la clarté, la sécurité
              mesurable, l’adoption rapide par vos équipes et la valeur à long terme.
            </p>

            {/* Remaining Institutional / Partner Logos (NO CI Identité) */}
            <div className="pt-4 border-t border-gray-100">
              <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-bold mb-4">
                Ils font confiance à notre exigence
              </p>
              <div className="flex flex-wrap items-center gap-8">
                {trustLogos.map((logo) => (
                  <Image
                    key={logo.alt}
                    src={logo.src}
                    alt={logo.alt}
                    width={110}
                    height={44}
                    className="h-9 md:h-10 w-auto object-contain grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* "NOS SERVICES" DARK INDIGO SECTION WITH OVERHANGING 6-CARD GRID (Screenshots 4 & 5) */}
      <section id="services" className="relative bg-[#201c45] text-white pt-24 pb-40 md:pb-48 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Centered Header */}
          <div className="text-center max-w-3xl mx-auto space-y-5 mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#d8ecff] text-[#2f80ed] text-[11px] font-bold uppercase tracking-[0.14em]">
              Nos services
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-title font-bold tracking-tight">
              Nous vous offrons le meilleur service.
            </h2>
            <p className="text-gray-300/90 text-base md:text-lg leading-relaxed font-light">
              Nous proposons un accompagnement complet en cybersécurité, Intelligence Artificielle,
              développement de sites & applications et consultance — conçu pour protéger vos
              opérations et accélérer votre croissance.
            </p>
          </div>

          {/* 3x2 Grid overhanging bottom */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 -mb-64 md:-mb-72 relative z-10">
            {/* Card 1 : Editorial Office Photo Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="relative rounded-2xl overflow-hidden shadow-xl min-h-[280px] md:min-h-[300px]"
            >
              <Image
                src="/services-office.jpg"
                alt="Équipe conseil et stratégie AVLYTECH"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Cards 2 to 6 : Split-Tint White Service Cards */}
            {serviceCards.map((service, idx) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: (idx + 1) * 0.06 }}
                  className="relative rounded-2xl bg-white text-[#0b0e1a] p-8 shadow-xl shadow-[#201c45]/10 overflow-hidden hover:-translate-y-1 transition-transform"
                >
                  {/* Signature subtle left lavender split-tint matching screenshots 4 & 5 */}
                  <div className="absolute inset-y-0 left-0 w-[38%] bg-[#f5f6ff] pointer-events-none" />

                  <div className="relative z-10 space-y-4">
                    <div className="text-[#201c45]">
                      <Icon size={36} strokeWidth={1.5} />
                    </div>
                    <h3 className="font-title font-bold text-xl leading-snug text-[#0b0e1a]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#4a5065] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Spacer for the overhanging service cards */}
      <div className="bg-white h-36 md:h-44" />

      {/* "NOTRE PROCESSUS" SECTION WITH 2x2 PASTEL CHECKERBOARD CARDS (Screenshot 6) */}
      <section id="processus" className="py-20 md:py-28 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-5"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#d8ecff] text-[#2f80ed] text-[11px] font-bold uppercase tracking-[0.14em]">
              Processus
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-title font-bold tracking-tight leading-[1.08] text-[#0b0e1a]">
              Notre processus d’accompagnement
            </h2>

            <p className="text-[#4a5065] text-base md:text-lg leading-relaxed">
              Notre méthode est conçue pour garantir l’organisation, la transparence et
              l’efficacité de vos initiatives — cybersécurité, IA, développement ou consultance —
              du premier échange jusqu’à la mise en production.
            </p>
          </motion.div>

          {/* Right 2x2 Pastel Cards with Dashed Connector Circle */}
          <div className="lg:col-span-7 relative">
            {/* Dashed circular connector behind cards */}
            <div className="hidden sm:block absolute inset-12 rounded-full border border-dashed border-[#25204d]/35 pointer-events-none" />

            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-6">
              {processSteps.map((step, idx) => {
                const Icon = step.icon
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className={`${step.bg} rounded-2xl p-8 text-center flex flex-col items-center justify-center space-y-3.5 min-h-[230px] shadow-sm`}
                  >
                    <Icon size={34} strokeWidth={1.5} className="text-[#0b0e1a]" />
                    <h3 className="font-title font-bold text-xl text-[#0b0e1a]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#4a5065] leading-relaxed max-w-[240px]">
                      {step.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  )
}
