import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

interface Project {
  id: string
  key: string
}

const PROJECTS: Project[] = [
  { id: 'race-lock', key: 'raceLock' },
  { id: '4hirschauer', key: 'fourHirschauer' },
  { id: 'stmicroelectronics', key: 'stmicroelectronics' },
  { id: 'skyvioo', key: 'skyvioo' },
  { id: 'innovation-defense', key: 'innovationDefense' },
  { id: 'pianopatch', key: 'pianopatch' },
  { id: 'aquaboulevard', key: 'aquaboulevard' },
  { id: 'triathlon', key: 'triathlon' },
]

export default function Projects() {
  const { t } = useTranslation('common')

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="heading-2 text-navy-900 mb-4">
            {t('projects.page.title')}
          </h1>
          <p className="text-xl text-slate-700 max-w-3xl mx-auto">
            {t('projects.page.subtitle')}
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {PROJECTS.map((project) => {
            const baseKey = `projects.cards.${project.key}`
            const featured = (t(`${baseKey}.featured`, {
              defaultValue: 'false',
            }) === 'true')
            const tags = (t(`${baseKey}.tags`, {
              returnObjects: true,
            }) as string[])

            return (
            <motion.div
              key={project.id}
              variants={item}
              className="relative"
            >
              <Link
                to={`/projects/${project.id}`}
                className={`card group cursor-pointer hover:shadow-xl transition-all duration-300 h-full flex flex-col ${
                  featured ? 'ring-2 ring-navy-200' : ''
                }`}
              >
                {/* Placeholder image */}
                <div className="aspect-video rounded-lg overflow-hidden mb-4 bg-gradient-to-br from-navy-100 to-blue-100 flex items-center justify-center">
                  <span className="text-4xl">📸</span>
                </div>

                {/* Project Header */}
                <div className="mb-4 flex-grow">
                  {featured && (
                    <span className="inline-block px-3 py-1 bg-navy-100 text-navy-700 rounded-full text-xs font-semibold mb-2">
                      {t('projects.badge.featured')}
                    </span>
                  )}
                  <h3 className="text-xl font-semibold text-navy-900 mb-1">
                    {t(`${baseKey}.title`)}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3">
                    {t(`${baseKey}.subtitle`)}
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {t(`${baseKey}.description`)}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <span className="text-sm font-medium text-navy-900 group-hover:text-navy-700 transition-colors inline-flex items-center gap-2">
                    {t('projects.cta.viewFull')}
                    <span className="group-hover:translate-x-1 transition-transform">
                      {t('projects.cta.arrow')}
                    </span>
                  </span>
                </div>
              </Link>
            </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
