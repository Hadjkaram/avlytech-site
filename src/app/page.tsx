'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

const interventionDomains = [
  {
    title: 'Cybersécurité',
    color: '#2563eb',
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
    title: 'Intelligence artificielle',
    color: '#7c3aed',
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
    title: 'IA générative',
    color: '#0891b2',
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
    title: 'IA agentique & orchestration',
    color: '#d97706',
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
    title: 'IA conversationnelle & vocale',
    color: '#e11d48',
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
    title: 'Développement digital',
    color: '#059669',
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
    title: 'Conseil & formation',
    color: '#25204d',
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

const aboutHighlights = [
  {
    title: 'Sécurité intégrée',
    desc: 'Protection des infrastructures, des applications et des données dès la conception.',
  },
  {
    title: 'IA orientée usage',
    desc: 'Modèles, RAG, agents autonomes et assistants vocaux pensés pour un impact concret.',
  },
  {
    title: 'Accompagnement global',
    desc: 'Un partenaire unique du conseil stratégique au déploiement opérationnel.',
  },
]

const processSteps = [
  {
    title: 'Audit & Découverte',
    description:
      'Nous analysons vos objectifs business, vos vulnérabilités cyber et vos opportunités IA à plus fort retour sur investissement.',
    bg: 'bg-[#fde2cf]',
  },
  {
    title: 'Stratégie & Conception',
    description:
      'Nous définissons l’architecture sécurisée, les flux et la feuille de route en privilégiant la clarté et la facilité d’adoption.',
    bg: 'bg-[#ece9fe]',
  },
  {
    title: 'Construire & Déployer',
    description:
      'Nous développons vos sites, applications, agents IA et dispositifs de sécurité selon des normes modernes et durables.',
    bg: 'bg-[#ece9fe]',
  },
  {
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

      {/* HERO SECTION (Flat light background, no gradients, no badges, no icons) */}
      <section id="accueil" className="pt-36 md:pt-44 pb-20 md:pb-28 px-6 bg-[#f6f8ff]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f80ed]">
              Bienvenue chez Avlytech
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-[56px] font-title font-bold leading-[1.08] tracking-tight text-[#0b0e1a]">
              Cybersécurité, IA & Digital. Accélérez votre croissance numérique.
            </h1>

            <p className="text-[#4a5065] text-base md:text-lg leading-relaxed max-w-xl">
              AVLYTECH accompagne les entreprises sur toute la chaîne de valeur numérique :
              cybersécurité, intelligence artificielle, IA générative, agents autonomes,
              développement digital, conseil et formation.
            </p>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-block bg-[#25204d] hover:bg-[#2f80ed] text-white px-8 py-3.5 rounded-md font-title font-semibold text-sm transition-colors"
              >
                Commencer
              </a>
            </div>
          </motion.div>

          {/* Right Concentric Circle with Cutout Character */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="lg:col-span-6 flex justify-center lg:justify-end pt-8 lg:pt-4"
          >
            <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[440px] md:h-[440px] flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-dashed border-[#2d265a]/35 pointer-events-none" />
              <div className="absolute inset-5 sm:inset-7 rounded-full bg-[#3f3870] pointer-events-none" />
              <div className="absolute inset-11 sm:inset-14 rounded-full bg-[#5b5390] pointer-events-none" />

              <div className="relative z-10 w-[86%] h-[112%] -mt-12 sm:-mt-16 rounded-b-full overflow-hidden flex items-end justify-center pointer-events-none">
                <Image
                  src="/hero-person.png"
                  alt="Professionnel utilisant une solution AVLYTECH"
                  width={423}
                  height={634}
                  className="h-full w-auto object-contain object-bottom"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* POURQUOI NOUS CHOISIR (Solid colors, no gradients, no icons) */}
      <section className="relative px-6 py-10 md:py-14 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#25204d] text-white rounded-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-stretch">
            <div className="p-8 md:p-9 lg:border-r lg:border-white/10 flex flex-col justify-center space-y-3">
              <h2 className="font-title font-bold text-2xl leading-snug">
                Pourquoi nous choisir
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed font-light">
                Nous combinons cybersécurité stratégique, intelligence artificielle pragmatique et
                ingénierie digitale pour livrer des solutions fiables et durables.
              </p>
            </div>

            <div className="p-8 md:p-9 flex flex-col justify-center space-y-3">
              <h3 className="font-title font-bold text-xl leading-snug">
                Sécurité & Sérénité
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed font-light">
                Une faille peut stopper votre activité. Nous protégeons votre capital numérique et
                faisons de votre sécurité un véritable accélérateur de confiance commerciale.
              </p>
            </div>

            <div className="bg-[#2f80ed] text-white rounded-xl p-8 md:p-9 lg:-my-6 flex flex-col justify-center space-y-3 relative z-10">
              <h3 className="font-title font-bold text-xl leading-snug">
                Conçu pour une croissance à long terme
              </h3>
              <p className="text-sm text-white/90 leading-relaxed font-light">
                Formation IA, agents autonomes, IA privée en entreprise et plateformes évolutives :
                nos solutions s’adaptent à votre croissance.
              </p>
            </div>

            <div className="p-8 md:p-9 flex flex-col justify-center space-y-3">
              <h3 className="font-title font-bold text-xl leading-snug">
                Meilleure stratégie
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed font-light">
                Notre accompagnement aligne dès le premier jour vos priorités commerciales,
                votre sécurité informatique, votre feuille de route IA et vos produits digitaux.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* À PROPOS DE NOUS */}
      <section id="apropos" className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex justify-center pt-10 lg:pt-6"
          >
            <div className="relative w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] flex items-end justify-center">
              <div className="absolute inset-0 rounded-full bg-[#f8c6a6] pointer-events-none" />
              <div className="relative z-10 w-full h-[114%] rounded-b-full overflow-hidden flex items-end justify-center pointer-events-none">
                <Image
                  src="/about-person.png"
                  alt="Accompagnement technologique AVLYTECH"
                  width={685}
                  height={621}
                  className="w-[112%] max-w-none h-auto object-contain object-bottom"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f80ed]">
              À propos de nous
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-title font-bold tracking-tight leading-[1.1] text-[#0b0e1a]">
              Des bases solides pour votre sécurité, votre IA et vos produits numériques
            </h2>

            <p className="text-[#4a5065] text-base md:text-lg leading-relaxed">
              Chez <strong className="text-[#0b0e1a] font-semibold">AVLYTECH</strong>, nous sommes
              convaincus que la performance durable repose sur des fondations technologiques
              irréprochables. Basée à Paris, notre équipe réunit cybersécurité, intelligence
              artificielle et ingénierie digitale sous un même toit.
            </p>

            <p className="text-[#4a5065] text-base md:text-lg leading-relaxed">
              Nous évitons de compliquer les choses. Nous privilégions la clarté, la sécurité
              mesurable, l’adoption rapide par vos équipes et la valeur à long terme.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#25204d]/10">
              {aboutHighlights.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <p className="font-title font-bold text-sm text-[#0b0e1a]">{item.title}</p>
                  <p className="text-xs text-[#4a5065] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES & DOMAINES D'INTERVENTION (Tout regroupé ensemble, sans blocs lourds, sans icônes, sans badges, sans dégradés) */}
      <section id="services" className="bg-white">
        {/* Top dark editorial intro band */}
        <div className="bg-[#201c45] text-white pt-20 pb-0 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-5 pb-16 lg:pb-20">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#93c5fd]">
                Nos services & domaines d&apos;intervention
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-title font-bold tracking-tight leading-[1.08]">
                Une maîtrise complète sur toute votre chaîne de valeur numérique.
              </h2>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed font-light max-w-2xl">
                Nous proposons un accompagnement complet en cybersécurité, intelligence
                artificielle, développement digital, conseil et formation — conçu pour protéger
                vos opérations et accélérer votre croissance.
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[420px] flex items-end justify-center">
                <Image
                  src="/services-person.png"
                  alt="Accompagnement conseil et stratégie AVLYTECH"
                  width={1024}
                  height={682}
                  className="w-full h-auto object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Clean Editorial List of the 7 Expertise Domains — Each with its own solid color accent, no cards/boxes, no icons, no badges */}
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="divide-y divide-[#25204d]/12 border-y border-[#25204d]/12">
            {interventionDomains.map((domain, idx) => (
              <motion.div
                key={domain.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="py-9 md:py-11 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                {/* Domain Title with its own solid color left rule */}
                <div className="lg:col-span-4 flex items-start gap-4">
                  <span
                    className="w-1 self-stretch min-h-[28px] shrink-0"
                    style={{ backgroundColor: domain.color }}
                  />
                  <h3
                    className="font-title font-bold text-2xl leading-snug"
                    style={{ color: domain.color }}
                  >
                    {domain.title}
                  </h3>
                </div>

                {/* Description + Clean Typographic List of Associated Services */}
                <div className="lg:col-span-8 space-y-4">
                  <p className="text-[#0b0e1a] text-base leading-relaxed">
                    {domain.description}
                  </p>
                  <p className="text-sm text-[#4a5065] leading-relaxed">
                    {domain.services.join('  /  ')}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTRE PROCESSUS (Flat pastel cells, no icons, no badges) */}
      <section id="processus" className="py-20 md:py-28 px-6 bg-white border-t border-[#25204d]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-5"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2f80ed]">
              Processus
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-title font-bold tracking-tight leading-[1.08] text-[#0b0e1a]">
              Notre processus d’accompagnement
            </h2>

            <p className="text-[#4a5065] text-base md:text-lg leading-relaxed">
              Notre méthode est conçue pour garantir l’organisation, la transparence et
              l’efficacité de vos initiatives — cybersécurité, IA, développement ou conseil —
              du premier échange jusqu’à la mise en production.
            </p>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`${step.bg} rounded-lg p-8 flex flex-col justify-center space-y-3 min-h-[200px]`}
              >
                <h3 className="font-title font-bold text-xl text-[#0b0e1a]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4a5065] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  )
}
