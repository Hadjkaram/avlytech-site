'use client'

import { useState, FormEvent } from 'react'

const domainOptions = [
  'Cybersécurité',
  'Intelligence artificielle',
  'IA générative',
  'IA agentique & orchestration',
  'IA conversationnelle & vocale',
  'Développement digital',
  'Conseil & formation',
]

export default function Contact() {
  const [selectedDomains, setSelectedDomains] = useState<string[]>([domainOptions[0]])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const toggleDomain = (domain: string) => {
    setSelectedDomains((prev) => {
      if (prev.includes(domain)) {
        return prev.length > 1 ? prev.filter((item) => item !== domain) : prev
      }
      return [...prev, domain]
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
    <section id="contact" className="py-24 md:py-32 bg-[#f2f8f8] text-[#0c242c] px-6 border-t border-[#0c242c]/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[2px] bg-[#e67e22]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#148596]">
                Contact
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-title font-extrabold tracking-[-0.03em] leading-[1.04] text-[#0c242c]">
              Parlons de votre prochain projet.
            </h2>
            <p className="text-[#3e5c63] text-base leading-relaxed">
              Cybersécurité, intelligence artificielle, développement digital ou conseil :
              échangez directement avec nos consultants à Paris.
            </p>
          </div>

          <div className="divide-y divide-[#0c242c]/12 border-y border-[#0c242c]/12">
            <div className="py-4 flex justify-between items-baseline gap-4">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#148596] font-semibold">
                Email
              </span>
              <a
                href="mailto:contact@avlytech.fr"
                className="font-semibold text-sm md:text-base text-[#0c242c] hover:text-[#e67e22] transition-colors"
              >
                contact@avlytech.fr
              </a>
            </div>

            <div className="py-4 flex justify-between items-baseline gap-4">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#148596] font-semibold">
                Téléphone
              </span>
              <a
                href="tel:+33658584843"
                className="font-semibold text-sm md:text-base text-[#0c242c] hover:text-[#e67e22] transition-colors"
              >
                +33 6 58 58 48 43
              </a>
            </div>

            <div className="py-4 flex justify-between items-baseline gap-4">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#148596] font-semibold">
                Bureaux
              </span>
              <span className="font-semibold text-sm md:text-base text-[#0c242c]">
                Paris, France
              </span>
            </div>
          </div>

          <div>
            <a
              href="https://wa.me/33658584843"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#1e8e68] hover:bg-[#0c242c] text-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
            >
              Discuter sur WhatsApp →
            </a>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 bg-white p-8 sm:p-10 border border-[#0c242c]/12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <fieldset className="space-y-3">
              <legend className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#148596]">
                Domaine d&apos;intervention souhaité
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1">
                {domainOptions.map((domain) => {
                  const checked = selectedDomains.includes(domain)
                  return (
                    <label
                      key={domain}
                      className="flex items-center gap-2.5 text-sm text-[#0c242c] cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleDomain(domain)}
                        className="h-4 w-4 accent-[#148596] cursor-pointer"
                      />
                      <span className={checked ? 'font-semibold text-[#0c242c]' : 'text-[#4c676e]'}>
                        {domain}
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-[#3e5c63] mb-2"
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
                  className="w-full bg-[#f2f8f8] border border-[#0c242c]/15 px-4 py-3 outline-none focus:border-[#148596] focus:bg-white transition-colors text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-[#3e5c63] mb-2"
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
                  className="w-full bg-[#f2f8f8] border border-[#0c242c]/15 px-4 py-3 outline-none focus:border-[#148596] focus:bg-white transition-colors text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-[#3e5c63] mb-2"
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
                className="w-full bg-[#f2f8f8] border border-[#0c242c]/15 px-4 py-3 outline-none focus:border-[#148596] focus:bg-white transition-colors text-sm resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                className="bg-[#e67e22] hover:bg-[#0c242c] text-white px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
              >
                Envoyer le brief →
              </button>

              {submitted && (
                <p className="text-xs text-[#1e8e68] font-semibold">
                  Votre messagerie s’ouvre avec votre brief pré-rempli.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
