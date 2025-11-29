import ProjectLayout from '../../components/ProjectLayout'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { markdownToHtml } from '../../utils/markdownToHtml'

export default function Skyvioo() {
  const { t } = useTranslation('common')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [showProject4Hirschauer, setShowProject4Hirschauer] = useState(false)

  useEffect(() => {
    const button = document.getElementById('supabase-4hirschauer-link')
    if (button) {
      button.addEventListener('click', () => setShowProject4Hirschauer(true))
      return () => button.removeEventListener('click', () => setShowProject4Hirschauer(true))
    }
  }, [])
  return (
    <ProjectLayout
      title={t('project.skyvioo.hero.title')}
      subtitle={t('project.skyvioo.hero.subtitle')}
      tags={['Automatisation', 'CRM', 'n8n', 'Airtable', 'Qualiopi', 'RGPD', 'Production']}
      prevProject={{ id: 'stmicroelectronics', title: 'STMicroelectronics IoT' }}
      nextProject={{ id: 'innovation-defense', title: '24H Innovation Défense' }}
    >
      <div className="space-y-12">
        {/* Introduction percutante */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="prose max-w-none"
        >
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6">
            <p className="text-base text-navy-900 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.skyvioo.intro')) }} />
          </div>
        </motion.div>

        {/* Ce que j'ai fait - PERTINENT */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.skyvioo.whatIDid.title')}</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">{t('project.skyvioo.whatIDid.analysis.number')}</div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.skyvioo.whatIDid.analysis.title')}</h3>
              <p className="text-sm text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.skyvioo.whatIDid.analysis.text')) }} />
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">{t('project.skyvioo.whatIDid.development.number')}</div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.skyvioo.whatIDid.development.title')}</h3>
              <p className="text-sm text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.skyvioo.whatIDid.development.text')) }} />
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">{t('project.skyvioo.whatIDid.compliance.number')}</div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.skyvioo.whatIDid.compliance.title')}</h3>
              <p className="text-sm text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.skyvioo.whatIDid.compliance.text')) }} />
            </div>

            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <div className="text-3xl font-bold text-blue-600 mb-2">{t('project.skyvioo.whatIDid.production.number')}</div>
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.skyvioo.whatIDid.production.title')}</h3>
              <p className="text-sm text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.skyvioo.whatIDid.production.text')) }} />
            </div>
          </div>
        </motion.section>

        {/* Apprentissage autonome - MISE EN AVANT */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-green-50 to-white border-2 border-green-200"
        >
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.skyvioo.learning.title')}</h2>
          
          <div className="bg-white rounded-xl p-6 border border-slate-200 mb-4">
            <p className="text-base text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.skyvioo.learning.p1')) }} />
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-base font-semibold text-navy-900 mb-2">{t('project.skyvioo.learning.journey.title')}</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {(t('project.skyvioo.learning.journey.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                    <li key={idx} dangerouslySetInnerHTML={{ __html: `• ${markdownToHtml(item)}` }} />
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-base font-semibold text-navy-900 mb-2">{t('project.skyvioo.learning.skills.title')}</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {(t('project.skyvioo.learning.skills.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                    <li key={idx} dangerouslySetInnerHTML={{ __html: `• ${markdownToHtml(item)}` }} />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Impact Business - RECRUTEMENT */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200"
        >
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.skyvioo.impact.title')}</h2>
          
          <div className="bg-white rounded-xl p-6 border border-slate-200">
            <p className="text-lg text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.skyvioo.impact.intro')) }} />
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-lg p-5 border border-blue-200">
                <h3 className="text-lg font-semibold text-navy-900 mb-2">{t('project.skyvioo.impact.closer.title')}</h3>
                <p className="text-sm text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.skyvioo.impact.closer.text')) }} />
              </div>
              <div className="bg-gradient-to-br from-green-50 to-white rounded-lg p-5 border border-green-200">
                <h3 className="text-lg font-semibold text-navy-900 mb-2">{t('project.skyvioo.impact.trainer.title')}</h3>
                <p className="text-sm text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.skyvioo.impact.trainer.text')) }} />
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm text-slate-700 italic">
                {t('project.skyvioo.impact.quote')}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Résultats chiffrés */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card"
        >
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.skyvioo.results.title')}</h2>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-5 border border-blue-200 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{t('project.skyvioo.results.time')}</div>
              <p className="text-sm text-slate-700">{t('project.skyvioo.results.timeLabel')}</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-white rounded-xl p-5 border border-green-200 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{t('project.skyvioo.results.recruitments')}</div>
              <p className="text-sm text-slate-700">{t('project.skyvioo.results.recruitmentsLabel')}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-5 border border-purple-200 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">{t('project.skyvioo.results.cost')}</div>
              <p className="text-sm text-slate-700">{t('project.skyvioo.results.costLabel')}</p>
            </div>
          </div>
        </motion.section>

        {/* ========== DÉTAILS TECHNIQUES (pour ceux qui scrollent) ========== */}

        {/* Exploration des solutions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-slate-50 to-white"
        >
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.skyvioo.exploration.title')}</h2>
          <p className="text-slate-700 mb-6" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.skyvioo.exploration.intro')) }} />
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl p-5 border border-slate-200">
              <h3 className="text-base font-semibold text-navy-900 mb-3">{t('project.skyvioo.exploration.tested.title')}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.skyvioo.exploration.tested.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx} dangerouslySetInnerHTML={{ __html: `• ${markdownToHtml(item)}` }} />
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-5 border border-slate-200">
              <h3 className="text-base font-semibold text-navy-900 mb-3">{t('project.skyvioo.exploration.chosen.title')}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.skyvioo.exploration.chosen.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx} dangerouslySetInnerHTML={{ __html: `• ${markdownToHtml(item)}` }} />
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-white rounded-xl p-6 border-2 border-green-200">
            <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.skyvioo.exploration.why.title')}</h3>
            <p className="text-sm text-slate-700 mb-3" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.skyvioo.exploration.why.p1')) }} />
            <p className="text-sm text-slate-700 font-semibold" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.skyvioo.exploration.why.p2')) }} />
          </div>
        </motion.section>

        {/* Problématique initiale */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card"
        >
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.skyvioo.problem.title')}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-base font-semibold text-navy-900 mb-3">{t('project.skyvioo.problem.before.title')}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.skyvioo.problem.before.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-base font-semibold text-navy-900 mb-3">{t('project.skyvioo.problem.after.title')}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.skyvioo.problem.after.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Solution mise en place */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-blue-50 to-white"
        >
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.skyvioo.architecture.title')}</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-5 border border-slate-200">
              <h3 className="text-base font-semibold text-navy-900 mb-2">{t('project.skyvioo.architecture.airtable.title')}</h3>
              <p className="text-sm text-slate-700">
                {t('project.skyvioo.architecture.airtable.text')}
              </p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-slate-200">
              <h3 className="text-base font-semibold text-navy-900 mb-2">{t('project.skyvioo.architecture.n8n.title')}</h3>
              <p className="text-sm text-slate-700">
                {t('project.skyvioo.architecture.n8n.text')}
              </p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-slate-200">
              <h3 className="text-base font-semibold text-navy-900 mb-2">{t('project.skyvioo.architecture.templates.title')}</h3>
              <p className="text-sm text-slate-700">
                {t('project.skyvioo.architecture.templates.text')}
              </p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-slate-200">
              <h3 className="text-base font-semibold text-navy-900 mb-2">{t('project.skyvioo.architecture.compliance.title')}</h3>
              <p className="text-sm text-slate-700">
                {t('project.skyvioo.architecture.compliance.text')}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Interfaces CRM - Images en grille 2 colonnes avec modal */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.skyvioo.interfaces.title')}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Dashboard Prospects */}
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-navy-900">{t('project.skyvioo.interfaces.dashboard.title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('project.skyvioo.interfaces.dashboard.description')}
              </p>
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-md cursor-pointer hover:shadow-xl hover:scale-[1.02] transition-all"
                onClick={() => setSelectedImage('/images/SKYVIOO/Dashboard1.png')}
              >
                <img
                  src="/images/SKYVIOO/Dashboard1.png"
                  alt="Dashboard Prospects Skyvioo"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Vue Leads */}
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-navy-900">{t('project.skyvioo.interfaces.leads.title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('project.skyvioo.interfaces.leads.description')}
              </p>
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-md cursor-pointer hover:shadow-xl hover:scale-[1.02] transition-all"
                onClick={() => setSelectedImage('/images/SKYVIOO/DashBoard2.png')}
              >
                <img
                  src="/images/SKYVIOO/DashBoard2.png"
                  alt={t('project.skyvioo.interfaces.leads.imageAlt')}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Fiche Lead */}
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-navy-900">{t('project.skyvioo.interfaces.detail.title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('project.skyvioo.interfaces.detail.description')}
              </p>
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-md cursor-pointer hover:shadow-xl hover:scale-[1.02] transition-all"
                onClick={() => setSelectedImage('/images/SKYVIOO/Fiche de Prospet.png')}
              >
                <img
                  src="/images/SKYVIOO/Fiche de Prospet.png"
                  alt={t('project.skyvioo.interfaces.detail.imageAlt')}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Table des Logs */}
            <div id="logs-section" className="space-y-2">
              <h3 className="text-base font-semibold text-navy-900">{t('project.skyvioo.interfaces.logs.title')}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t('project.skyvioo.interfaces.logs.description')}
              </p>
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-md cursor-pointer hover:shadow-xl hover:scale-[1.02] transition-all"
                onClick={() => setSelectedImage('/images/SKYVIOO/Loggeur.png')}
              >
                <img
                  src="/images/SKYVIOO/Loggeur.png"
                  alt={t('project.skyvioo.interfaces.logs.imageAlt')}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </motion.section>

        {/* Modal pour agrandir les images */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-w-6xl max-h-[90vh] w-full h-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage}
                  alt={t('project.skyvioo.modal.imageAlt')}
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl font-bold transition-colors"
                >
                  {t('project.skyvioo.modal.close')}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Popup modal pour projet 4Hirschauer */}
        <AnimatePresence>
          {showProject4Hirschauer && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
              onClick={() => setShowProject4Hirschauer(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setShowProject4Hirschauer(false)}
                  className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-2xl font-bold transition-colors"
                >
                  ×
                </button>

                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-navy-900 mb-2">
                      {t('project.skyvioo.popup.title')}
                    </h2>
                    <p className="text-base text-slate-600">
                      {t('project.skyvioo.popup.subtitle')}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {['Web', 'Automatisation', 'Full-stack', 'Supabase', 'n8n', 'Production', 'SaaS'].map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <Link
                      to="/projects/4hirschauer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 text-white rounded-lg font-medium hover:bg-navy-800 transition-colors"
                    >
                      {t('project.skyvioo.popup.seeProject')}
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Workflows principaux */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-slate-50 to-white"
        >
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.skyvioo.workflows.title')}</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-5 border border-slate-200">
              <h3 className="text-base font-semibold text-navy-900 mb-2">{t('project.skyvioo.workflows.ingestion.title')}</h3>
              <p className="text-xs text-slate-700 mb-2">
                {t('project.skyvioo.workflows.ingestion.text')}
              </p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-slate-200">
              <h3 className="text-base font-semibold text-navy-900 mb-2">{t('project.skyvioo.workflows.relance.title')}</h3>
              <p className="text-xs text-slate-700 mb-2">
                {t('project.skyvioo.workflows.relance.text')}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Stack Technique */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card"
        >
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.skyvioo.techStack.title')}</h2>
          <div className="flex flex-wrap gap-3">
            {(t('project.skyvioo.techStack.items', { returnObjects: true }) as string[]).map((tech: string) => (
              <span key={tech} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                {tech}
              </span>
            ))}
          </div>
        </motion.section>
      </div>
    </ProjectLayout>
  )
}
