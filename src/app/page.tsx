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
  Lock,
  Cpu,
  CheckCircle2,
} from 'lucide-react'

const aboutHighlights = [
  {
    icon: Lock,
    title: 'Sécurité by Design',
    desc: 'Protection intégrée dès la conception',
  },
  {
    icon: Cpu,
    title: 'IA Pragmatique',
    desc: 'Agents & modèles privés orientés ROI',
  },
  {
    icon: CheckCircle2,
    title: 'Pilotage 360°',
    desc: 'Un partenaire unique de la stratégie au code',
  },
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

      {/* HERO SECTION */}
      <section
        id="accueil"
        className="relative pt-36 md:pt-44 pb-20 md:pb-28 px-6 bg-gradient-to-br from-[#f6f8ff] via-[#fafbff] to-[#eef2ff] overflow-hidden"
      >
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

          {/* Right Concentric Circle with Cutout Character Popping Out Above */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 flex justify-center lg:justify-end pt-8 lg:pt-4"
          >
            <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[440px] md:h-[440px] flex items-center justify-center">
              {/* Outer dashed circle */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#2d265a]/35 pointer-events-none" />
              {/* Middle indigo ring */}
              <div className="absolute inset-5 sm:inset-7 rounded-full bg-[#3f3870] shadow-2xl shadow-[#25204d]/15 pointer-events-none" />
              {/* Inner lighter indigo circle */}
              <div className="absolute inset-11 sm:inset-14 rounded-full bg-[#5b5390] pointer-events-none" />

              {/* Cutout Character: bottom follows inner circle curve, head pops out above the circle */}
              <div className="relative z-10 w-[86%] h-[112%] -mt-12 sm:-mt-16 rounded-b-full overflow-hidden flex items-end justify-center pointer-events-none">
                <Image
                  src="/hero-person.png"
                  alt="Professionnel utilisant une solution AVLYTECH"
                  width={423}
                  height={634}
                  className="h-full w-auto object-contain object-bottom drop-shadow-[0_12px_20px_rgba(20,16,45,0.28)]"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FLOATING "POURQUOI NOUS CHOISIR" BAR */}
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

      {/* "À PROPOS DE NOUS" SECTION */}
      <section id="apropos" className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left Soft Peach Circle with Cutout Character Popping Out Above */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex justify-center pt-10 lg:pt-6"
          >
            <div className="relative w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] flex items-end justify-center">
              {/* Soft peach circular backdrop */}
              <div className="absolute inset-0 rounded-full bg-[#f8c6a6] pointer-events-none" />

              {/* Cutout Character: bottom clipped cleanly to the peach circle, head pops outside the top */}
              <div className="relative z-10 w-full h-[114%] rounded-b-full overflow-hidden flex items-end justify-center pointer-events-none">
                <Image
                  src="/about-person.png"
                  alt="Accompagnement technologique AVLYTECH"
                  width={685}
                  height={621}
                  className="w-[112%] max-w-none h-auto object-contain object-bottom drop-shadow-[0_10px_18px_rgba(37,32,77,0.18)]"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Narrative + Key Commitments Block */}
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
              irréprochables. Basée à Paris, notre équipe conjugue cybersécurité de haut niveau,
              Intelligence Artificielle sur mesure et ingénierie web & mobile sous un même toit.
            </p>

            <p className="text-[#4a5065] text-base md:text-lg leading-relaxed">
              Nous évitons de compliquer les choses. Nous privilégions la clarté, la sécurité
              mesurable, l’adoption rapide par vos équipes et la valeur à long terme.
            </p>

            {/* Upgraded 3-Pillar Commitments Block */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
              {aboutHighlights.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#f6f8ff] border border-[#25204d]/5 p-4 space-y-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#d8ecff] text-[#2f80ed] flex items-center justify-center">
                      <Icon size={18} />
                    </div>
                    <p className="font-title font-bold text-sm text-[#0b0e1a]">{item.title}</p>
                    <p className="text-xs text-[#4a5065] leading-relaxed">{item.desc}</p>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* "NOS SERVICES" DARK INDIGO SECTION WITH OVERHANGING 6-CARD GRID */}
      <section id="services" className="relative bg-[#201c45] text-white pt-24 pb-40 md:pb-48 px-6">
        <div className="max-w-7xl mx-auto">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 -mb-64 md:-mb-72 relative z-10">
            {/* Card 1 : Cutout Services Visual (no background) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="relative rounded-2xl overflow-hidden min-h-[280px] md:min-h-[300px] flex items-end justify-center"
            >
              <Image
                src="/services-person.png"
                alt="Équipe conseil et stratégie AVLYTECH"
                width={1024}
                height={682}
                className="w-full h-full object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.35)]"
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

      <div className="bg-white h-36 md:h-44" />

      {/* "NOTRE PROCESSUS" SECTION */}
      <section id="processus" className="py-20 md:py-28 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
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

          <div className="lg:col-span-7 relative">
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
