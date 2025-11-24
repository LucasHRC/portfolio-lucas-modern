import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [cvForm, setCvForm] = useState({
    email: '',
    reason: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  const handleCvSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('CV request:', cvForm)
  }

  const contactMethods = [
    {
      icon: '✉️',
      title: 'Email',
      value: 'lucas.hirschauer@gmail.com',
      href: 'mailto:lucas.hirschauer@gmail.com',
    },
    {
      icon: '📱',
      title: 'Téléphone',
      value: '07 83 70 62 99',
      href: 'tel:+33783706299',
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'Lucas Hirschauer',
      href: 'https://linkedin.com/in/lucas-hirschauer',
    },
  ]

  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="container max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="heading-2 text-navy-900 mb-4">Contact</h1>
          <p className="text-xl text-slate-700 max-w-3xl mx-auto">
            Discutons de votre projet — Innovation, prototypage ou automatisation
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="heading-3 text-navy-900 mb-8">Restons en contact</h2>
            
            <div className="space-y-6 mb-12">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={index}
                  href={method.href}
                  target={method.title === 'LinkedIn' ? '_blank' : undefined}
                  rel={method.title === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                  className="flex items-start p-6 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-all duration-300 group"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-3xl mr-4 group-hover:scale-110 transition-transform">
                    {method.icon}
                  </span>
                  <div>
                    <h3 className="font-semibold text-navy-900 mb-1">
                      {method.title}
                    </h3>
                    <p className="text-slate-700 group-hover:text-navy-600 transition-colors">
                      {method.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="p-8 bg-gradient-to-br from-navy-50 to-blue-50 rounded-2xl">
              <h3 className="font-semibold text-navy-900 mb-3">
                Disponibilité
              </h3>
              <p className="text-slate-700">
                Actuellement disponible pour des projets freelance, 
                collaborations et opportunités de stage.
              </p>
            </div>
          </motion.div>

          {/* Contact Form + CV */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            {/* Formulaire contact classique */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="heading-3 text-navy-900 mb-8">Envoyez un message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                    Nom
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent outline-none transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent outline-none transition-all resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full btn-primary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Envoyer le message
                </motion.button>
              </form>
            </div>

            {/* Formulaire CV + aperçu */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
              <h2 className="text-lg font-semibold text-navy-900">
                Recevoir mon CV par mail
              </h2>
              <p className="text-sm text-slate-700">
                Renseignez votre adresse e-mail et, si vous le souhaitez, le contexte de votre demande.
                L&apos;envoi sera automatisé plus tard via n8n.
              </p>

              <form onSubmit={handleCvSubmit} className="space-y-4">
                <div>
                  <label htmlFor="cv-email" className="block text-sm font-medium text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="cv-email"
                    required
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent outline-none transition-all"
                    value={cvForm.email}
                    onChange={(e) => setCvForm({ ...cvForm, email: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="cv-reason" className="block text-sm font-medium text-slate-700 mb-1">
                    Raison (optionnelle)
                  </label>
                  <input
                    type="text"
                    id="cv-reason"
                    placeholder="Recrutement, collaboration, curiosité..."
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent outline-none transition-all"
                    value={cvForm.reason}
                    onChange={(e) => setCvForm({ ...cvForm, reason: e.target.value })}
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-navy-800 transition-colors"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Recevoir mon CV par mail
                </motion.button>
              </form>

              <div className="mt-4 grid gap-4 md:grid-cols-2 items-center">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
                  <p className="font-semibold mb-1">Aperçu rapide</p>
                  <p>
                    CV complet de Lucas Hirschauer — compétences, expériences,
                    projets entrepreneuriaux et formation ESILV.
                  </p>
                  <a
                    href="/cv-lucas-hirschauer.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center text-[11px] font-medium text-navy-900 hover:underline"
                  >
                    Ouvrir le CV en plein écran
                  </a>
                </div>
                <div className="hidden md:block h-40 rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                  <iframe
                    src="/cv-lucas-hirschauer.pdf#page=1&zoom=80"
                    title="CV Lucas Hirschauer"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>
            {/* Bloc de signature */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center gap-2">
              <p className="text-sm text-slate-700">
                Au plaisir d&apos;échanger,
              </p>
              <p className="text-sm font-semibold text-navy-900">
                Lucas Hirschauer
              </p>
              <div className="bg-white px-4 py-2 rounded-md border border-slate-200">
                <img
                  src="/images/signature_LH.png"
                  alt="Signature de Lucas Hirschauer"
                  className="h-10 w-auto object-contain"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

