'use client'

import { useState, FormEvent } from 'react'
import { Send, MessageCircle, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react'

const subjects = [
  'Cybersécurité & Audit',
  'Formation IA',
  'Agents IA & IA en Entreprise',
  'RAG',
  'Orchestration IA',
  'Agentique IA',
  'LLM',
  'VLM',
  'MML',
  'Machine Learning',
  'Deep Learning',
  'YOLO',
  'PyTorch',
  'Site Web & Application',
  'Consultance Globale',
]

export default function Contact() {
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([subjects[0]])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const toggleSubject = (subject: string) => {
    setSelectedSubjects((prev) => {
      if (prev.includes(subject)) {
        return prev.length > 1 ? prev.filter((item) => item !== subject) : prev
      }
      return [...prev, subject]
    })
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const domainsLabel = selectedSubjects.join(', ')
    const mailSubject = encodeURIComponent(`[AVLYTECH] ${domainsLabel} — ${name || 'Nouveau brief'}`)
    const mailBody = encodeURIComponent(
      `Nom : ${name}\nEmail : ${email}\nDomaines : ${domainsLabel}\n\nMessage :\n${message}`
    )
    window.location.href = `mailto:contact@avlytech.fr?subject=${mailSubject}&body=${mailBody}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#f6f8ff] text-[#0b0e1a] px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-7">
          <div className="space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#d8ecff] text-[#2f80ed] text-[11px] font-bold uppercase tracking-[0.14em]">
              Contact
            </span>
            <h2 className="text-4xl md:text-5xl font-title font-bold tracking-tight leading-[1.08] text-[#0b0e1a]">
              Parlons de votre prochain projet.
            </h2>
            <p className="text-[#4a5065] text-base md:text-lg leading-relaxed">
              Cybersécurité, Intelligence Artificielle, développement de sites et applications ou
              consultance : échangez directement avec notre direction à Paris.
            </p>
          </div>

          <div className="space-y-4 pt-1">
            <a
              href="mailto:contact@avlytech.fr"
              className="flex items-center gap-4 text-[#0b0e1a] hover:text-[#2f80ed] transition"
            >
              <div className="w-11 h-11 rounded-2xl bg-white shadow-sm border border-[#25204d]/5 flex items-center justify-center text-[#2f80ed]">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">Email</p>
                <p className="font-semibold text-sm md:text-base">contact@avlytech.fr</p>
              </div>
            </a>

            <a
              href="tel:+33658584843"
              className="flex items-center gap-4 text-[#0b0e1a] hover:text-[#2f80ed] transition"
            >
              <div className="w-11 h-11 rounded-2xl bg-white shadow-sm border border-[#25204d]/5 flex items-center justify-center text-[#2f80ed]">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">Téléphone</p>
                <p className="font-semibold text-sm md:text-base">+33 6 58 58 48 43</p>
              </div>
            </a>

            <div className="flex items-center gap-4 text-[#0b0e1a]">
              <div className="w-11 h-11 rounded-2xl bg-white shadow-sm border border-[#25204d]/5 flex items-center justify-center text-[#2f80ed]">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold">Bureaux</p>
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
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 shadow-xl shadow-[#25204d]/5 border border-[#25204d]/5">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4a5065]">
                Domaine d’intervention
              </label>
              <div className="flex flex-wrap gap-2">
                {subjects.map((subject) => {
                  const active = selectedSubjects.includes(subject)
                  return (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => toggleSubject(subject)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#2f80ed] text-white shadow-sm'
                          : 'bg-[#f6f8ff] text-[#4a5065] hover:bg-[#d8ecff] hover:text-[#2f80ed]'
                      }`}
                    >
                      {subject}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-[#4a5065] mb-2">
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
                <label htmlFor="contact-email" className="block text-xs font-semibold text-[#4a5065] mb-2">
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
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[#4a5065] mb-2">
                Votre besoin
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Décrivez vos objectifs en cybersécurité, IA, développement web/mobile ou consultance..."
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
    </section>
  )
}
