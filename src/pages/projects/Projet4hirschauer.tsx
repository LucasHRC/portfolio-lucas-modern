import ProjectLayout from '../../components/ProjectLayout'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { markdownToHtml } from '../../utils/markdownToHtml'

export default function Projet4hirschauer() {
  const { t } = useTranslation('common')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [iframeError, setIframeError] = useState(false)

  return (
    <ProjectLayout
      title={t('project.fourHirschauer.hero.title')}
      subtitle={t('project.fourHirschauer.hero.subtitle')}
      tags={['Web', 'Automatisation', 'Full-stack', 'Supabase', 'n8n', 'Production', 'SaaS']}
      prevProject={{ id: 'race-lock', title: 'Race&Lock' }}
      nextProject={{ id: 'stmicroelectronics', title: 'STMicroelectronics IoT' }}
    >
      <div className="space-y-16">
        {/* Contexte et Navigation côte à côte */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="heading-3 text-navy-900">{t('project.fourHirschauer.context.title')}</h2>
              <p className="text-sm text-slate-600 mt-1">{t('project.fourHirschauer.context.subtitle')}</p>
            </div>
            <a
              href="https://9-babord-tribord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-navy-900 text-white rounded-lg text-sm font-semibold hover:bg-navy-800 transition-colors shadow-md hover:shadow-lg flex items-center gap-2"
            >
              {t('project.fourHirschauer.context.navigateLeft')}
            </a>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Colonne gauche : Contexte synthétisé */}
            <div className="lg:w-2/5 lg:order-1">
              <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200">
                <h3 className="text-lg font-semibold text-navy-900 mb-4">{t('project.fourHirschauer.context.contextTitle')}</h3>
                <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <p dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.context.p1')) }} />
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <p className="text-xs text-slate-700 italic" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.context.origin')) }} />
                  </div>
                  <p dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.context.p2')) }} />
                </div>
              </div>
            </div>

            {/* Colonne droite : iframe */}
            <div id="iframe-section" className="lg:w-3/5 lg:order-2">
              {!iframeError ? (
                <div className="relative w-full rounded-xl overflow-hidden border-2 border-slate-200 shadow-xl bg-white">
                  <div className="absolute top-0 left-0 right-0 h-12 bg-slate-100 border-b border-slate-200 flex items-center px-4 z-10">
                    <div className="flex items-center gap-2 w-full">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                      </div>
                      <div className="ml-4 flex-1 bg-white rounded px-3 py-1.5 text-xs text-slate-600 border border-slate-300 truncate">
                        /images/4Hirschauer/site/index.html
                      </div>
                    </div>
                  </div>
                  <div className="pt-12">
                    <iframe
                      src="/images/4Hirschauer/site/index.html"
                      className="w-full border-0"
                      style={{ height: '600px', display: 'block' }}
                      title={t('project.fourHirschauer.context.iframeTitle')}
                      loading="lazy"
                      sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
                      onError={() => setIframeError(true)}
                    />
                  </div>
                </div>
              ) : (
                <div className="relative w-full rounded-xl overflow-hidden border-2 border-slate-200 shadow-xl bg-gradient-to-br from-blue-50 to-cyan-50 p-12 text-center">
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-navy-900">{t('project.fourHirschauer.context.iframeError.title')}</h3>
                    <p className="text-sm text-slate-700">
                      {t('project.fourHirschauer.context.iframeError.text')}
                    </p>
                    <a
                      href="https://9-babord-tribord.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-6 py-3 bg-navy-900 text-white rounded-lg font-semibold hover:bg-navy-800 transition-colors shadow-lg hover:shadow-xl mt-4"
                    >
                      {t('project.fourHirschauer.context.iframeError.visitSite')}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.section>

        {/* Objectifs */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.fourHirschauer.objectives.title')}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-white rounded-xl p-6 border border-green-200">
              <h3 className="text-lg font-semibold text-navy-900 mb-3 flex items-center gap-2">
                {t('project.fourHirschauer.objectives.public.title')}
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.fourHirschauer.objectives.public.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-6 border border-purple-200">
              <h3 className="text-lg font-semibold text-navy-900 mb-3 flex items-center gap-2">
                <span className="text-2xl">🔐</span>
                {t('project.fourHirschauer.objectives.admin.title')}
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.fourHirschauer.objectives.admin.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 bg-slate-50 rounded-xl p-6 border border-slate-200">
            <p className="text-sm text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.objectives.summary')) }} />
          </div>
        </motion.section>

        {/* Mon rôle */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-amber-50 to-white"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.fourHirschauer.role.title')}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-base font-semibold text-navy-900 mb-3">{t('project.fourHirschauer.role.design.title')}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.fourHirschauer.role.design.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-base font-semibold text-navy-900 mb-3">{t('project.fourHirschauer.role.backend.title')}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.fourHirschauer.role.backend.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-base font-semibold text-navy-900 mb-3">{t('project.fourHirschauer.role.analytics.title')}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.fourHirschauer.role.analytics.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-base font-semibold text-navy-900 mb-3">{t('project.fourHirschauer.role.production.title')}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.fourHirschauer.role.production.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Fonctionnalités site public */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.fourHirschauer.publicSite.title')}</h2>
          
          <div className="space-y-4 text-base text-slate-700 leading-relaxed">
            <p dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.publicSite.intro')) }} />
            
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                <h4 className="font-semibold text-navy-900 mb-2">{t('project.fourHirschauer.publicSite.features.presentation.title')}</h4>
                <p className="text-sm text-slate-700">
                  {t('project.fourHirschauer.publicSite.features.presentation.description')}
                </p>
              </div>
              
              <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                <h4 className="font-semibold text-navy-900 mb-2">{t('project.fourHirschauer.publicSite.features.calendar.title')}</h4>
                <p className="text-sm text-slate-700">
                  {t('project.fourHirschauer.publicSite.features.calendar.description')}
                </p>
              </div>
              
              <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                <h4 className="font-semibold text-navy-900 mb-2">{t('project.fourHirschauer.publicSite.features.pricing.title')}</h4>
                <p className="text-sm text-slate-700">
                  {t('project.fourHirschauer.publicSite.features.pricing.description')}
                </p>
              </div>
              
              <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                <h4 className="font-semibold text-navy-900 mb-2">{t('project.fourHirschauer.publicSite.features.form.title')}</h4>
                <p className="text-sm text-slate-700">
                  {t('project.fourHirschauer.publicSite.features.form.description')}
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Fonctionnalités plateforme admin - avec images */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.fourHirschauer.adminPlatform.title')}</h2>
          
          <div className="space-y-8">
            {/* Dashboard */}
            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-4">{t('project.fourHirschauer.adminPlatform.dashboard.title')}</h3>
              <p className="text-sm text-slate-700 mb-4 leading-relaxed">
                {t('project.fourHirschauer.adminPlatform.dashboard.description')}
              </p>
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-md cursor-pointer hover:shadow-xl hover:scale-[1.01] transition-all"
                onClick={() => setSelectedImage('/images/4Hirschauer/Acceuil_Plateforme_Gestion.avif')}
              >
                <img
                  src="/images/4Hirschauer/Acceuil_Plateforme_Gestion.avif"
                  alt={t('project.fourHirschauer.adminPlatform.dashboard.imageAlt')}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Calendrier */}
            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-4">{t('project.fourHirschauer.adminPlatform.calendar.title')}</h3>
              <p className="text-sm text-slate-700 mb-4 leading-relaxed">
                {t('project.fourHirschauer.adminPlatform.calendar.description')}
              </p>
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-md cursor-pointer hover:shadow-xl hover:scale-[1.01] transition-all"
                onClick={() => setSelectedImage('/images/4Hirschauer/Calendrier-des-reservations.avif')}
              >
                <img
                  src="/images/4Hirschauer/Calendrier-des-reservations.avif"
                  alt={t('project.fourHirschauer.adminPlatform.calendar.imageAlt')}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Tableau réservations */}
            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-4">{t('project.fourHirschauer.adminPlatform.reservations.title')}</h3>
              <p className="text-sm text-slate-700 mb-4 leading-relaxed">
                {t('project.fourHirschauer.adminPlatform.reservations.description')}
              </p>
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-md cursor-pointer hover:shadow-xl hover:scale-[1.01] transition-all"
                onClick={() => setSelectedImage('/images/4Hirschauer/Tableau-des-reservation_PlatGestion.avif')}
              >
                <img
                  src="/images/4Hirschauer/Tableau-des-reservation_PlatGestion.avif"
                  alt={t('project.fourHirschauer.adminPlatform.reservations.imageAlt')}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Modification réservation */}
            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-4">{t('project.fourHirschauer.adminPlatform.modification.title')}</h3>
              <p className="text-sm text-slate-700 mb-4 leading-relaxed">
                {t('project.fourHirschauer.adminPlatform.modification.description')}
              </p>
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-md cursor-pointer hover:shadow-xl hover:scale-[1.01] transition-all"
                onClick={() => setSelectedImage('/images/4Hirschauer/Menu-Modification-Reservation.avif')}
              >
                <img
                  src="/images/4Hirschauer/Menu-Modification-Reservation.avif"
                  alt={t('project.fourHirschauer.adminPlatform.modification.imageAlt')}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Analytics */}
            <div>
              <h3 className="text-xl font-semibold text-navy-900 mb-4">{t('project.fourHirschauer.adminPlatform.analytics.title')}</h3>
              <p className="text-sm text-slate-700 mb-4 leading-relaxed">
                {t('project.fourHirschauer.adminPlatform.analytics.description')}
              </p>
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-md cursor-pointer hover:shadow-xl hover:scale-[1.01] transition-all"
                onClick={() => setSelectedImage('/images/4Hirschauer/Analitics_Plateforme_Gestion.avif')}
              >
                <img
                  src="/images/4Hirschauer/Analitics_Plateforme_Gestion.avif"
                  alt={t('project.fourHirschauer.adminPlatform.analytics.imageAlt')}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </motion.section>

        {/* Architecture technique */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-blue-50 to-white"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.fourHirschauer.architecture.title')}</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-4">{t('project.fourHirschauer.architecture.stack.title')}</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-5 border border-slate-200">
                  <h4 className="font-semibold text-navy-900 mb-2">{t('project.fourHirschauer.architecture.stack.frontend.title')}</h4>
                  <ul className="space-y-1 text-sm text-slate-700">
                    {(t('project.fourHirschauer.architecture.stack.frontend.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-white rounded-lg p-5 border border-slate-200">
                  <h4 className="font-semibold text-navy-900 mb-2">{t('project.fourHirschauer.architecture.stack.backend.title')}</h4>
                  <ul className="space-y-1 text-sm text-slate-700">
                    {(t('project.fourHirschauer.architecture.stack.backend.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-lg p-5 border border-slate-200">
                  <h4 className="font-semibold text-navy-900 mb-2">{t('project.fourHirschauer.architecture.stack.database.title')}</h4>
                  <ul className="space-y-1 text-sm text-slate-700">
                    {(t('project.fourHirschauer.architecture.stack.database.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-4">{t('project.fourHirschauer.architecture.flow.title')}</h3>
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-6 border border-blue-200">
                <p className="text-sm text-slate-700 leading-relaxed mb-3" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.architecture.flow.p1')) }} />
                <p className="text-sm text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.architecture.flow.p2')) }} />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-4">{t('project.fourHirschauer.architecture.workflows.title')}</h3>
              <div className="bg-white rounded-lg p-5 border border-slate-200">
                <ul className="space-y-2 text-sm text-slate-700">
                  {(t('project.fourHirschauer.architecture.workflows.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                    <li key={idx} dangerouslySetInnerHTML={{ __html: `• ${markdownToHtml(item)}` }} />
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-navy-900 mb-4">{t('project.fourHirschauer.architecture.scalability.title')}</h3>
              <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
                <p className="text-sm text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.architecture.scalability.text')) }} />
              </div>
            </div>
          </div>
        </motion.section>

        {/* Défis & Solutions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.fourHirschauer.challenges.title')}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-red-50 to-white rounded-xl p-6 border border-red-200">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.fourHirschauer.challenges.sync.title')}</h3>
              <p className="text-sm text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.challenges.sync.challenge')) }} />
              <p className="text-sm text-slate-700 leading-relaxed mt-2" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.challenges.sync.solution')) }} />
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white rounded-xl p-6 border border-green-200">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.fourHirschauer.challenges.requests.title')}</h3>
              <p className="text-sm text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.challenges.requests.challenge')) }} />
              <p className="text-sm text-slate-700 leading-relaxed mt-2" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.challenges.requests.solution')) }} />
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border border-blue-200">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.fourHirschauer.challenges.ui.title')}</h3>
              <p className="text-sm text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.challenges.ui.challenge')) }} />
              <p className="text-sm text-slate-700 leading-relaxed mt-2" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.challenges.ui.solution')) }} />
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-6 border border-purple-200">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.fourHirschauer.challenges.reliability.title')}</h3>
              <p className="text-sm text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.challenges.reliability.challenge')) }} />
              <p className="text-sm text-slate-700 leading-relaxed mt-2" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.challenges.reliability.solution')) }} />
            </div>
          </div>
        </motion.section>

        {/* Évolution V2 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-indigo-50 to-white border-2 border-indigo-200"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.fourHirschauer.evolution.title')}</h2>
          
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-6 border border-slate-200">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.fourHirschauer.evolution.features.title')}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.fourHirschauer.evolution.features.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx} dangerouslySetInnerHTML={{ __html: `• ${markdownToHtml(item)}` }} />
                ))}
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-5 border border-blue-200">
              <h3 className="text-base font-semibold text-navy-900 mb-2">{t('project.fourHirschauer.evolution.ai.title')}</h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-2">
                {t('project.fourHirschauer.evolution.ai.p1')}
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {t('project.fourHirschauer.evolution.ai.p2')}
              </p>
            </div>
            
            <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
              <p className="text-sm text-slate-700 italic">
                {t('project.fourHirschauer.evolution.note')}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Conclusion */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-200"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.fourHirschauer.conclusion.title')}</h2>
          
          <div className="space-y-4 text-base text-slate-700 leading-relaxed">
            <p dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.conclusion.intro')) }} />
            
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="bg-white rounded-lg p-5 border border-slate-200">
                <h4 className="font-semibold text-navy-900 mb-2">{t('project.fourHirschauer.conclusion.skills.architecture.title')}</h4>
                <p className="text-sm text-slate-700">
                  {t('project.fourHirschauer.conclusion.skills.architecture.description')}
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-5 border border-slate-200">
                <h4 className="font-semibold text-navy-900 mb-2">{t('project.fourHirschauer.conclusion.skills.fullstack.title')}</h4>
                <p className="text-sm text-slate-700">
                  {t('project.fourHirschauer.conclusion.skills.fullstack.description')}
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-5 border border-slate-200">
                <h4 className="font-semibold text-navy-900 mb-2">{t('project.fourHirschauer.conclusion.skills.automation.title')}</h4>
                <p className="text-sm text-slate-700">
                  {t('project.fourHirschauer.conclusion.skills.automation.description')}
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-5 border border-slate-200">
                <h4 className="font-semibold text-navy-900 mb-2">{t('project.fourHirschauer.conclusion.skills.ux.title')}</h4>
                <p className="text-sm text-slate-700">
                  {t('project.fourHirschauer.conclusion.skills.ux.description')}
                </p>
              </div>
            </div>
            
            <div className="mt-8 bg-white rounded-xl p-6 border border-slate-200">
              <p className="text-base text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.fourHirschauer.conclusion.final')) }} />
            </div>
          </div>
        </motion.section>
      </div>

      {/* Modal pour agrandir les images */}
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
              alt={t('project.fourHirschauer.modal.imageAlt')}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
            >
              {t('project.fourHirschauer.modal.close')}
            </button>
          </motion.div>
        </motion.div>
      )}
    </ProjectLayout>
  )
}
