import ProjectLayout from '../../components/ProjectLayout'
import { useTranslation } from 'react-i18next'
import { markdownToHtml } from '../../utils/markdownToHtml'

export default function InnovationDefense() {
  const { t } = useTranslation('common')
  return (
    <ProjectLayout
      title={t('project.innovationDefense.hero.title')}
      subtitle={t('project.innovationDefense.hero.subtitle')}
      tags={['CAO', 'Impression 3D', 'Prototypage rapide', 'Forces spéciales', 'R&D']}
      prevProject={{ id: 'skyvioo', title: 'CRM Skyvioo' }}
      nextProject={{ id: 'pianopatch', title: 'PianoPatch' }}
    >
      <div className="space-y-12">
        {/* Hero */}
        <section className="card bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-700 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <h1 className="text-3xl md:text-4xl font-semibold">
                {t('project.innovationDefense.hero.title')}
              </h1>
              <p className="text-base md:text-lg text-slate-100">
                {t('project.innovationDefense.hero.subtitle')}
              </p>
              <p className="text-sm text-emerald-100/90">
                {t('project.innovationDefense.hero.context')}
              </p>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <div className="aspect-square w-40 md:w-48 rounded-3xl border border-emerald-300/40 bg-gradient-to-br from-slate-800 to-emerald-600 flex items-center justify-center shadow-xl">
                <span className="text-5xl md:text-6xl">⛺</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contexte */}
        <section className="card">
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.innovationDefense.context.title')}</h2>
          <p className="text-base text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.innovationDefense.context.text')) }} />
        </section>

        {/* Problématique */}
        <section className="card">
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.innovationDefense.problem.title')}</h2>
          <p className="text-base text-slate-700 leading-relaxed mb-3" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.innovationDefense.problem.intro')) }} />
          <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
            {(t('project.innovationDefense.problem.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>

        {/* Mon rôle */}
        <section className="card">
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.innovationDefense.role.title')}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
                  <p className="text-sm text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.innovationDefense.role.p1')) }} />
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.innovationDefense.role.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx} dangerouslySetInnerHTML={{ __html: `• ${markdownToHtml(item)}` }} />
                ))}
              </ul>
            </div>
            <div className="card bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-700 text-slate-50 border-slate-800">
              <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
                <span className="text-xl">🧰</span> {t('project.innovationDefense.role.tools.title')}
              </h3>
              <ul className="space-y-2 text-sm">
                {(t('project.innovationDefense.role.tools.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Approche technique */}
        <section className="card bg-gradient-to-br from-slate-50 to-emerald-50">
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.innovationDefense.approach.title')}</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-5 border border-slate-200">
              <h3 className="text-sm font-semibold text-navy-900 mb-2">{t('project.innovationDefense.approach.design.title')}</h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                {t('project.innovationDefense.approach.design.text')}
              </p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-slate-200">
              <h3 className="text-sm font-semibold text-navy-900 mb-2">{t('project.innovationDefense.approach.modularity.title')}</h3>
              <p className="text-xs text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.innovationDefense.approach.modularity.text')) }} />
            </div>
            <div className="bg-white rounded-xl p-5 border border-slate-200">
              <h3 className="text-sm font-semibold text-navy-900 mb-2">{t('project.innovationDefense.approach.mvp.title')}</h3>
              <p className="text-xs text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.innovationDefense.approach.mvp.text')) }} />
            </div>
          </div>
        </section>

        {/* Confidentialité */}
        <section className="card border-2 border-amber-200 bg-amber-50">
          <h2 className="heading-3 text-navy-900 mb-3">{t('project.innovationDefense.confidentiality.title')}</h2>
          <p className="text-sm text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.innovationDefense.confidentiality.text')) }} />
        </section>

        {/* Compétences */}
        <section className="card">
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.innovationDefense.skills.title')}</h2>
          <div className="grid md:grid-cols-3 gap-3">
            {(t('project.innovationDefense.skills.items', { returnObjects: true }) as string[]).map((skill: string) => (
              <span
                key={skill}
                className="px-3 py-2 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Résultats & apprentissages */}
        <section className="card bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-700 text-slate-50">
          <h2 className="heading-3 text-white mb-4">{t('project.innovationDefense.results.title')}</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <div className="text-3xl font-bold mb-1">{t('project.innovationDefense.results.time')}</div>
              <p className="text-sm text-emerald-100">{t('project.innovationDefense.results.timeLabel')}</p>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">{t('project.innovationDefense.results.challenge')}</div>
              <p className="text-sm text-emerald-100">
                {t('project.innovationDefense.results.challengeLabel')}
              </p>
            </div>
          </div>
          <div className="bg-white/5 rounded-xl p-5">
            <p className="text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.innovationDefense.results.p1')) }} />
            <ul className="mt-3 space-y-1 text-sm text-emerald-100">
              {(t('project.innovationDefense.results.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                <li key={idx}>• {item}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </ProjectLayout>
  )
}

