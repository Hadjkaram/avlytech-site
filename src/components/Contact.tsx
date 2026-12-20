'use client'

import { useState, FormEvent } from 'react'
import { Send, MessageCircle, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react'

const subjects = [
  'Cybersécurité & Audit',
  'Formation IA',
  'Agents IA & IA en Entreprise',
  'Site Web & Application',
  'Consultance Globale',
]

export default function Contact() {
  const [selectedSubject, setSelectedSubject] = useState(subjects[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const mailSubject = encodeURIComponent(`[AVLYTECH] ${selectedSubject} — ${name || 'Nouveau brief'}`)
    const mailBody = encodeURIComponent(
      `Nom : ${name}\nEmail : ${email}\nSujet : ${selectedSubject}\n\nMessage :\n${message}`
    )
    window.location.href = `mailto:contact@avlytech.fr?subject=${mailSubject}&body=${mailBody}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 md:py-36 bg-white text-[#0a0f14] px-6 border-t border-gray-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#e67e22]">
              Contact & Brief Stratégique
            </span>
            <h2 className="text-5xl md:text-7xl font-title font-black tracking-tight uppercase leading-[0.92]">
              Parlons <br />
              <span className="text-[#e67e22]">Futur.</span>
            </h2>
            <p className="text-lg text-gray-600 font-light leading-relaxed max-w-md">
              Cybersécurité, Intelligence Artificielle, développement ou consultance : partagez vos
              enjeux et échangeons directement avec nos fondateurs.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <a
              href="mailto:contact@avlytech.fr"
              className="flex items-center gap-4 text-gray-700 hover:text-[#1a5b6e] transition"
            >
              <div className="w-11 h-11 rounded-2xl bg-gray-100 flex items-center justify-center text-[#1a5b6e]">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">Email</p>
                <p className="font-semibold">contact@avlytech.fr</p>
              </div>
            </a>

            <a
              href="tel:+33658584843"
              className="flex items-center gap-4 text-gray-700 hover:text-[#1a5b6e] transition"
            >
              <div className="w-11 h-11 rounded-2xl bg-gray-100 flex items-center justify-center text-[#1a5b6e]">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">Téléphone</p>
                <p className="font-semibold">+33 6 58 58 48 43</p>
              </div>
            </a>

            <div className="flex items-center gap-4 text-gray-700">
              <div className="w-11 h-11 rounded-2xl bg-gray-100 flex items-center justify-center text-[#1a5b6e]">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">Bureaux</p>
                <p className="font-semibold">Paris, France</p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="https://wa.me/33658584843"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 group bg-[#25D366]/10 hover:bg-[#25D366] text-[#0a0f14] hover:text-white px-5 py-3.5 rounded-full transition-all"
            >
              <div className="w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#25D366] transition-colors">
                <MessageCircle size={18} fill="currentColor" />
              </div>
              <span className="font-title font-bold text-sm uppercase tracking-wider pr-2">
                Discuter sur WhatsApp
              </span>
            </a>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 bg-[#f7f9fb] rounded-3xl p-8 sm:p-10 md:p-12 border border-gray-200/80">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                Votre besoin prioritaire
              </label>
              <div className="flex flex-wrap gap-2.5">
                {subjects.map((subject) => {
                  const active = selectedSubject === subject
                  return (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => setSelectedSubject(subject)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#070b10] text-white shadow-sm'
                          : 'bg-white text-gray-600 border border-gray-200 hover:border-[#1a5b6e]'
                      }`}
                    >
                      {subject}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-[0.18em] text-gray-500 mb-2">
                  Votre Nom
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex. Jean Dupont"
                  className="w-full rounded-2xl bg-white border border-gray-200 px-5 py-4 outline-none focus:border-[#1a5b6e] transition-colors text-base"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-[0.18em] text-gray-500 mb-2">
                  Email Professionnel
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nom@entreprise.com"
                  className="w-full rounded-2xl bg-white border border-gray-200 px-5 py-4 outline-none focus:border-[#1a5b6e] transition-colors text-base"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-[0.18em] text-gray-500 mb-2">
                Décrivez vos objectifs
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Audit cybersécurité, formation IA pour vos équipes, création d'agents IA, site/application ou mission de consultance..."
                className="w-full rounded-2xl bg-white border border-gray-200 px-5 py-4 outline-none focus:border-[#1a5b6e] transition-colors text-base resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                className="bg-[#070b10] text-white px-9 py-4 rounded-full font-title font-bold text-sm uppercase tracking-wider hover:bg-[#e67e22] transition-all inline-flex items-center justify-center gap-3 cursor-pointer"
              >
                Envoyer le brief
                <Send size={17} />
              </button>

              {submitted && (
                <p className="inline-flex items-center gap-2 text-sm text-[#1a5b6e] font-semibold">
                  <CheckCircle2 size={17} />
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
