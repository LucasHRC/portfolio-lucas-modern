import ProjectLayout from '../../components/ProjectLayout'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { markdownToHtml } from '../../utils/markdownToHtml'

export default function Microsoft2017() {
  const { t } = useTranslation('common')
  return (
    <ProjectLayout
      title={t('project.microsoft2017.hero.title')}
      subtitle={t('project.microsoft2017.hero.subtitle')}
      tags={['Innovation', 'IA', 'Réalité Mixte', 'Découverte professionnelle', '2017']}
      prevProject={{ id: 'pianopatch', title: 'PianoPatch' }}
      nextProject={{ id: 'race-lock', title: 'Race&Lock' }}
    >
      {/* Intro */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="prose max-w-none mb-12"
      >
        <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 mb-8">
          <p className="text-lg text-navy-900 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.microsoft2017.hero.p1')) }} />
          <p className="text-base text-slate-700 mt-4 italic">
            {t('project.microsoft2017.hero.p2')}
          </p>
        </div>
      </motion.div>

      {/* Contexte */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">{t('project.microsoft2017.context.title')}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-semibold text-navy-900 mb-2">{t('project.microsoft2017.context.location.title')}</h3>
            <p className="text-slate-700 text-sm">
              {t('project.microsoft2017.context.location.text')}
            </p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-navy-900 mb-2">{t('project.microsoft2017.context.period.title')}</h3>
            <p className="text-slate-700 text-sm">
              {t('project.microsoft2017.context.period.text')}
            </p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-navy-900 mb-2">{t('project.microsoft2017.context.employees.title')}</h3>
            <p className="text-slate-700 text-sm">
              {t('project.microsoft2017.context.employees.text')}
            </p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-navy-900 mb-2">{t('project.microsoft2017.context.leader.title')}</h3>
            <p className="text-slate-700 text-sm">
              {t('project.microsoft2017.context.leader.text')}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Ce que j'ai découvert */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">{t('project.microsoft2017.discoveries.title')}</h2>
        <div className="space-y-6">
          <div className="card bg-gradient-to-br from-blue-50 to-white">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">
                IA
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-navy-900 mb-2">{t('project.microsoft2017.discoveries.ai.title')}</h3>
                <p className="text-sm text-slate-700 mb-2">
                  {t('project.microsoft2017.discoveries.ai.p1')}
                </p>
                <p className="text-sm text-slate-600 italic">
                  {t('project.microsoft2017.discoveries.ai.note')}
                </p>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-purple-50 to-white">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">
                MR
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-navy-900 mb-2">{t('project.microsoft2017.discoveries.hololens.title')}</h3>
                <p className="text-sm text-slate-700 mb-2">
                  {t('project.microsoft2017.discoveries.hololens.p1')}
                </p>
                <p className="text-sm text-slate-700 mb-2" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.microsoft2017.discoveries.hololens.p2')) }} />
                <p className="text-sm text-slate-600 italic">
                  {t('project.microsoft2017.discoveries.hololens.note')}
                </p>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-green-50 to-white">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">
                BI
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-navy-900 mb-2">{t('project.microsoft2017.discoveries.powerbi.title')}</h3>
                <p className="text-sm text-slate-700 mb-2">
                  {t('project.microsoft2017.discoveries.powerbi.p1')}
                </p>
                <p className="text-sm text-slate-600 italic">
                  {t('project.microsoft2017.discoveries.powerbi.note')}
                </p>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-red-50 to-white">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-red-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">
                SEC
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-navy-900 mb-2">{t('project.microsoft2017.discoveries.security.title')}</h3>
                <p className="text-sm text-slate-700 mb-2">
                  {t('project.microsoft2017.discoveries.security.p1')}
                </p>
                <p className="text-sm text-slate-600 italic">
                  {t('project.microsoft2017.discoveries.security.note')}
                </p>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-yellow-50 to-white">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-yellow-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">
                DEV
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-navy-900 mb-2">{t('project.microsoft2017.discoveries.dev.title')}</h3>
                <p className="text-sm text-slate-700 mb-2">
                  {t('project.microsoft2017.discoveries.dev.p1')}
                </p>
                <p className="text-sm text-slate-600 italic">
                  {t('project.microsoft2017.discoveries.dev.note')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Format du stage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">{t('project.microsoft2017.format.title')}</h2>
        <div className="card bg-slate-50">
          <p className="text-slate-700 mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.microsoft2017.format.intro')) }} />
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-semibold text-navy-900 mb-1">{t('project.microsoft2017.format.schedule.monday.day')}</p>
              <p className="text-slate-600">{t('project.microsoft2017.format.schedule.monday.content')}</p>
            </div>
            <div>
              <p className="font-semibold text-navy-900 mb-1">{t('project.microsoft2017.format.schedule.tuesday.day')}</p>
              <p className="text-slate-600">{t('project.microsoft2017.format.schedule.tuesday.content')}</p>
            </div>
            <div>
              <p className="font-semibold text-navy-900 mb-1">{t('project.microsoft2017.format.schedule.wednesday.day')}</p>
              <p className="text-slate-600">{t('project.microsoft2017.format.schedule.wednesday.content')}</p>
            </div>
            <div>
              <p className="font-semibold text-navy-900 mb-1">{t('project.microsoft2017.format.schedule.thursday.day')}</p>
              <p className="text-slate-600">{t('project.microsoft2017.format.schedule.thursday.content')}</p>
            </div>
            <div>
              <p className="font-semibold text-navy-900 mb-1">{t('project.microsoft2017.format.schedule.friday.day')}</p>
              <p className="text-slate-600">{t('project.microsoft2017.format.schedule.friday.content')}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Ce que ça m'a apporté */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">{t('project.microsoft2017.impact.title')}</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-600 pl-6 py-2">
            <p className="text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.microsoft2017.impact.vision')) }} />
          </div>

          <div className="border-l-4 border-purple-600 pl-6 py-2">
            <p className="text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.microsoft2017.impact.culture')) }} />
          </div>

          <div className="border-l-4 border-green-600 pl-6 py-2">
            <p className="text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.microsoft2017.impact.prototyping')) }} />
          </div>

          <div className="border-l-4 border-red-600 pl-6 py-2">
            <p className="text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.microsoft2017.impact.systemic')) }} />
          </div>
        </div>
      </motion.div>

      {/* Chiffres clés */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">{t('project.microsoft2017.figures.title')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center card">
            <div className="text-3xl font-bold text-blue-600 mb-2">{t('project.microsoft2017.figures.employeesFr')}</div>
            <div className="text-xs text-slate-600">{t('project.microsoft2017.figures.employeesFrLabel')}</div>
          </div>
          <div className="text-center card">
            <div className="text-3xl font-bold text-blue-600 mb-2">{t('project.microsoft2017.figures.employeesWorld')}</div>
            <div className="text-xs text-slate-600">{t('project.microsoft2017.figures.employeesWorldLabel')}</div>
          </div>
          <div className="text-center card">
            <div className="text-3xl font-bold text-blue-600 mb-2">{t('project.microsoft2017.figures.countries')}</div>
            <div className="text-xs text-slate-600">{t('project.microsoft2017.figures.countriesLabel')}</div>
          </div>
          <div className="text-center card">
            <div className="text-3xl font-bold text-blue-600 mb-2">{t('project.microsoft2017.figures.revenue')}</div>
            <div className="text-xs text-slate-600">{t('project.microsoft2017.figures.revenueLabel')}</div>
          </div>
        </div>
      </motion.div>

      {/* Thématiques explorées */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">{t('project.microsoft2017.themes.title')}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card hover:shadow-lg transition-shadow">
            <h3 className="font-semibold text-navy-900 mb-3">
              {t('project.microsoft2017.themes.xbox.title')}
            </h3>
            <p className="text-sm text-slate-700">
              {t('project.microsoft2017.themes.xbox.text')}
            </p>
          </div>

          <div className="card hover:shadow-lg transition-shadow">
            <h3 className="font-semibold text-navy-900 mb-3">
              {t('project.microsoft2017.themes.av.title')}
            </h3>
            <p className="text-sm text-slate-700">
              {t('project.microsoft2017.themes.av.text')}
            </p>
          </div>

          <div className="card hover:shadow-lg transition-shadow">
            <h3 className="font-semibold text-navy-900 mb-3">
              {t('project.microsoft2017.themes.social.title')}
            </h3>
            <p className="text-sm text-slate-700">
              {t('project.microsoft2017.themes.social.text')}
            </p>
          </div>

          <div className="card hover:shadow-lg transition-shadow">
            <h3 className="font-semibold text-navy-900 mb-3">
              {t('project.microsoft2017.themes.ecosystem.title')}
            </h3>
            <p className="text-sm text-slate-700">
              {t('project.microsoft2017.themes.ecosystem.text')}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Réflexion actuelle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">{t('project.microsoft2017.reflection.title')}</h2>
        <div className="card bg-navy-50 border-navy-200">
          <p className="text-slate-700 leading-relaxed mb-4">
            {t('project.microsoft2017.reflection.p1')}
          </p>
          <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.microsoft2017.reflection.p2')) }} />
          <ul className="space-y-2 text-sm text-slate-700 ml-4">
            {(t('project.microsoft2017.reflection.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-slate-700 leading-relaxed mt-6 italic">
            {t('project.microsoft2017.reflection.p3')}
          </p>
        </div>
      </motion.div>

      {/* Remerciements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">{t('project.microsoft2017.thanks.title')}</h2>
        <div className="card bg-gradient-to-br from-slate-50 to-white">
          <p className="text-sm text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.microsoft2017.thanks.text')) }} />
        </div>
      </motion.div>

      {/* Galerie photos - placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="heading-3 text-navy-900 mb-6">{t('project.microsoft2017.gallery.title')}</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md">
            <img
              src="/images/Microsoft/Microsoft ISSY.png"
              alt={t('project.microsoft2017.gallery.issyAlt')}
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
          <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md">
            <img
              src="/images/Microsoft/Hololens.png"
              alt={t('project.microsoft2017.gallery.hololensAlt')}
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>
    </ProjectLayout>
  )
}

