import ProjectLayout from '../../components/ProjectLayout'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { markdownToHtml } from '../../utils/markdownToHtml'

export default function STMicroelectronics() {
  const { t } = useTranslation('common')
  return (
    <ProjectLayout
      title={t('project.stmicroelectronics.hero.title')}
      subtitle={t('project.stmicroelectronics.hero.subtitle')}
      tags={['IoT', 'Industry 4.0', 'C#', 'Autodesk Inventor', 'Mécatronique', 'R&D']}
      prevProject={{ id: '4hirschauer', title: 'Plateforme 4hirschauer' }}
      nextProject={{ id: 'skyvioo', title: 'CRM Skyvioo' }}
    >
      <div className="space-y-16">
        {/* Image du site - taille réduite */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center"
        >
          <div className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/images/STM/Site_ST_Exterieur.png"
              alt={t('project.stmicroelectronics.images.siteAlt')}
              className="w-full h-auto"
              loading="eager"
            />
          </div>
        </motion.div>

        {/* Contexte entreprise */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 md:p-12"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.stmicroelectronics.context.title')}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.context.p1')) }} />
              <p className="text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.context.p2')) }} />
            </div>
            <div className="space-y-3">
              <div className="card">
                <h3 className="font-semibold text-navy-900 mb-2">{t('project.stmicroelectronics.context.keyFigures.title')}</h3>
                <ul className="text-sm text-slate-700 space-y-1">
                  {(t('project.stmicroelectronics.context.keyFigures.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                    <li key={idx} dangerouslySetInnerHTML={{ __html: `• ${markdownToHtml(item)}` }} />
                  ))}
                </ul>
              </div>
              <div className="card">
                <h3 className="font-semibold text-navy-900 mb-2">{t('project.stmicroelectronics.context.sectors.title')}</h3>
                <ul className="text-sm text-slate-700 space-y-1">
                  {(t('project.stmicroelectronics.context.sectors.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Contexte du stage */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.stmicroelectronics.internship.title')}</h2>
          <div className="card">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{t('project.stmicroelectronics.internship.period.value')}</div>
                <div className="text-sm text-slate-700 font-semibold">{t('project.stmicroelectronics.internship.period.label')}</div>
                <div className="text-xs text-slate-600 mt-1">{t('project.stmicroelectronics.internship.period.subtitle')}</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{t('project.stmicroelectronics.internship.location.value')}</div>
                <div className="text-sm text-slate-700 font-semibold">{t('project.stmicroelectronics.internship.location.label')}</div>
                <div className="text-xs text-slate-600 mt-1">{t('project.stmicroelectronics.internship.location.subtitle')}</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{t('project.stmicroelectronics.internship.team.value')}</div>
                <div className="text-sm text-slate-700 font-semibold">{t('project.stmicroelectronics.internship.team.label')}</div>
                <div className="text-xs text-slate-600 mt-1">{t('project.stmicroelectronics.internship.team.subtitle')}</div>
              </div>
            </div>
            <p className="text-sm text-slate-700 mt-6">
              {t('project.stmicroelectronics.internship.description')}
            </p>
          </div>
        </motion.section>

        {/* Les 5 missions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.stmicroelectronics.missions.title')}</h2>
          
          {/* Mission 1 : Montre connectée */}
          <div className="card mb-6 bg-gradient-to-br from-green-50 to-white">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-navy-900 mb-3">
                  {t('project.stmicroelectronics.missions.watch.title')}
                </h3>
                <p className="text-sm text-slate-700 mb-3" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.missions.watch.description')) }} />
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">{t('project.stmicroelectronics.missions.watch.features.title')}</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {(t('project.stmicroelectronics.missions.watch.features.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">{t('project.stmicroelectronics.missions.watch.role.title')}</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {(t('project.stmicroelectronics.missions.watch.role.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission 2 : Robot Marius */}
          <div className="card mb-6 bg-gradient-to-br from-blue-50 to-white">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-navy-900 mb-3">
                  {t('project.stmicroelectronics.missions.robot.title')}
                </h3>
                <p className="text-sm text-slate-700 mb-3" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.missions.robot.description')) }} />
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">{t('project.stmicroelectronics.missions.robot.work.title')}</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {(t('project.stmicroelectronics.missions.robot.work.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                        <li key={idx} dangerouslySetInnerHTML={{ __html: `• ${markdownToHtml(item)}` }} />
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">{t('project.stmicroelectronics.missions.robot.learnings.title')}</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {(t('project.stmicroelectronics.missions.robot.learnings.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission 3 : Programmation C# */}
          <div className="card mb-6 bg-gradient-to-br from-purple-50 to-white">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-navy-900 mb-3">
                  {t('project.stmicroelectronics.missions.csharp.title')}
                </h3>
                <p className="text-sm text-slate-700 mb-3" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.missions.csharp.description')) }} />
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">{t('project.stmicroelectronics.missions.csharp.features.title')}</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {(t('project.stmicroelectronics.missions.csharp.features.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">{t('project.stmicroelectronics.missions.csharp.tech.title')}</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {(t('project.stmicroelectronics.missions.csharp.tech.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission 4 : Autodesk Inventor Pro */}
          <div className="card mb-6 bg-gradient-to-br from-orange-50 to-white">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-orange-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                4
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-navy-900 mb-3">
                  {t('project.stmicroelectronics.missions.inventor.title')}
                </h3>
                <p className="text-sm text-slate-700 mb-3" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.missions.inventor.description')) }} />
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">{t('project.stmicroelectronics.missions.inventor.carts.title')}</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {(t('project.stmicroelectronics.missions.inventor.carts.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">{t('project.stmicroelectronics.missions.inventor.cases.title')}</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {(t('project.stmicroelectronics.missions.inventor.cases.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="text-xs text-slate-600 italic mt-4">
                  {t('project.stmicroelectronics.missions.inventor.note')}
                </p>
              </div>
            </div>
          </div>

          {/* Mission 5 : Confidentialité */}
          <div className="card bg-gradient-to-br from-red-50 to-white">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-red-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                5
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-navy-900 mb-3">
                  {t('project.stmicroelectronics.missions.confidentiality.title')}
                </h3>
                <p className="text-sm text-slate-700 mb-3" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.missions.confidentiality.description')) }} />
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">{t('project.stmicroelectronics.missions.confidentiality.email.title')}</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {(t('project.stmicroelectronics.missions.confidentiality.email.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">{t('project.stmicroelectronics.missions.confidentiality.classification.title')}</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {(t('project.stmicroelectronics.missions.confidentiality.classification.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">{t('project.stmicroelectronics.missions.confidentiality.training.title')}</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {(t('project.stmicroelectronics.missions.confidentiality.training.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Défi anglophone */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-navy-50 to-blue-50 rounded-2xl p-8 md:p-12"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.stmicroelectronics.english.title')}</h2>
          <div className="space-y-4 text-slate-700 leading-relaxed">
            <p dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.english.p1')) }} />
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="card bg-white">
                <h3 className="font-semibold text-navy-900 mb-3">{t('project.stmicroelectronics.english.progress.title')}</h3>
                <ul className="text-sm text-slate-700 space-y-2">
                  {(t('project.stmicroelectronics.english.progress.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="card bg-white">
                <h3 className="font-semibold text-navy-900 mb-3">{t('project.stmicroelectronics.english.team.title')}</h3>
                <ul className="text-sm text-slate-700 space-y-2">
                  {(t('project.stmicroelectronics.english.team.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-sm italic mt-4">
              {t('project.stmicroelectronics.english.note')}
            </p>
          </div>
        </motion.section>

        {/* Stack technique */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.stmicroelectronics.techStack.title')}</h2>
          <div className="flex flex-wrap gap-3">
            {(t('project.stmicroelectronics.techStack.items', { returnObjects: true }) as string[]).map((tech: string) => (
              <span
                key={tech}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.section>

        {/* Résultats & Impact */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.stmicroelectronics.results.title')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">{t('project.stmicroelectronics.results.missions.value')}</div>
              <div className="text-sm text-slate-700 font-semibold">{t('project.stmicroelectronics.results.missions.label')}</div>
              <div className="text-xs text-slate-600 mt-1">{t('project.stmicroelectronics.results.missions.subtitle')}</div>
            </div>
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">{t('project.stmicroelectronics.results.months.value')}</div>
              <div className="text-sm text-slate-700 font-semibold">{t('project.stmicroelectronics.results.months.label')}</div>
              <div className="text-xs text-slate-600 mt-1">{t('project.stmicroelectronics.results.months.subtitle')}</div>
            </div>
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">{t('project.stmicroelectronics.results.english.value')}</div>
              <div className="text-sm text-slate-700 font-semibold">{t('project.stmicroelectronics.results.english.label')}</div>
              <div className="text-xs text-slate-600 mt-1">{t('project.stmicroelectronics.results.english.subtitle')}</div>
            </div>
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">{t('project.stmicroelectronics.results.company.value')}</div>
              <div className="text-sm text-slate-700 font-semibold">{t('project.stmicroelectronics.results.company.label')}</div>
              <div className="text-xs text-slate-600 mt-1">{t('project.stmicroelectronics.results.company.subtitle')}</div>
            </div>
          </div>
        </motion.section>

        {/* Recommandation LinkedIn */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.stmicroelectronics.recommendation.title')}</h2>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Texte à gauche */}
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6">
              <p className="text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.recommendation.text')) }} />
            </div>
            {/* Image à droite - plus grande */}
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              <img
                src="/images/STM/Reco_HowardTang.png"
                alt={t('project.stmicroelectronics.recommendation.imageAlt')}
                className="w-full h-auto"
              />
            </div>
          </div>
        </motion.section>

        {/* Réflexion personnelle */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-slate-50 to-white border-2 border-blue-200"
        >
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.stmicroelectronics.reflection.title')}</h2>
          <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.reflection.p1')) }} />
          <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.reflection.p2')) }} />
          <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.reflection.p3')) }} />
          <p className="text-slate-700 leading-relaxed italic" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.reflection.p4')) }} />
        </motion.section>

        {/* Remerciements */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-blue-50 to-white"
        >
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.stmicroelectronics.thanks.title')}</h2>
          <div className="space-y-3 text-sm text-slate-700">
            <p dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.thanks.sammy')) }} />
            <p dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.thanks.gorkem')) }} />
            <p dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.thanks.team')) }} />
            <p dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.stmicroelectronics.thanks.stm')) }} />
          </div>
        </motion.section>
      </div>
    </ProjectLayout>
  )
}
