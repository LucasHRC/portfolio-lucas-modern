import { motion } from 'framer-motion'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function Contact() {
  const [formData, setFormData] = useState({
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const { t } = useTranslation('common')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('https://mac-mini-de-lucas.tail7bfe69.ts.net/webhook/Message-Direct-Portfolio', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: formData.message,
          timestamp: new Date().toISOString(),
        }),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({ message: '' })
        // Réinitialiser le message de succès après 5 secondes
        setTimeout(() => setSubmitStatus('idle'), 5000)
      } else {
        setSubmitStatus('error')
        setTimeout(() => setSubmitStatus('idle'), 5000)
      }
    } catch (error) {
      console.error('Erreur lors de l\'envoi du message:', error)
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus('idle'), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactMethods = [
    {
      icon: '✉️',
      title: t('contact.methods.email'),
      value: 'lucas.hirschauer@gmail.com',
      href: 'mailto:lucas.hirschauer@gmail.com',
    },
    {
      icon: '📱',
      title: t('contact.methods.phone'),
      value: '07 83 70 62 99',
      href: 'tel:+33783706299',
    },
    {
      icon: '💼',
      title: t('contact.methods.linkedin'),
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
          <h1 className="heading-2 text-navy-900 mb-4">
            {t('contact.hero.title')}
          </h1>
          <p className="text-xl text-slate-700 max-w-3xl mx-auto">
            {t('contact.hero.subtitle')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="heading-3 text-navy-900 mb-8">{t('contact.methods.title')}</h2>
            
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

            {/* Signature - protégée contre le téléchargement */}
            <div className="mb-12 flex justify-center">
              <div 
                className="bg-white px-6 py-4 rounded-xl border border-slate-200 shadow-sm relative select-none"
                onContextMenu={(e) => e.preventDefault()}
              >
                {/* Overlay transparent pour bloquer les interactions directes avec l'image */}
                <div className="absolute inset-0 z-10" />
                <img
                  src="/images/signature_LH.png"
                  alt={t('contact.signatureAlt')}
                  className="h-12 w-auto object-contain pointer-events-none"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                />
              </div>
            </div>

            <div className="p-8 bg-gradient-to-br from-navy-50 to-blue-50 rounded-2xl">
              <h3 className="font-semibold text-navy-900 mb-3">
                {t('contact.availability.title')}
              </h3>
              <p className="text-slate-700">
                {t('contact.availability.text')}
              </p>
            </div>
          </motion.div>

          {/* Formulaire de contact */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            {/* Formulaire contact anonyme */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="heading-3 text-navy-900 mb-4">
                {t('contact.form.title')}
              </h2>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                {t('contact.form.description')}
              </p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                    {t('contact.form.labelMessage')}
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    placeholder={t('contact.form.placeholderMessage')}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent outline-none transition-all resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                {submitStatus === 'success' && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
                    {t('contact.form.success', 'Message envoyé avec succès !')}
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {t('contact.form.error', 'Erreur lors de l\'envoi. Veuillez réessayer.')}
                  </div>
                )}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting ? t('contact.form.sending', 'Envoi...') : t('contact.form.submit')}
                </motion.button>
              </form>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}

