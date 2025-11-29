import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

interface ProjectLayoutProps {
  children: ReactNode
  title: string
  subtitle: string
  tags: string[]
  prevProject?: { id: string; title: string }
  nextProject?: { id: string; title: string }
}

export default function ProjectLayout({
  children,
  title,
  subtitle,
  tags,
  prevProject,
  nextProject,
}: ProjectLayoutProps) {
  const { t } = useTranslation('common')
  
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="mx-auto px-6 sm:px-8 lg:px-12" style={{ maxWidth: '85%', width: '100%' }}>
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-slate-600">
          <Link to="/" className="hover:text-navy-900 transition-colors">
            {t('projectLayout.breadcrumb.home')}
          </Link>
          <span className="mx-2">›</span>
          <Link to="/projects" className="hover:text-navy-900 transition-colors">
            {t('projectLayout.breadcrumb.projects')}
          </Link>
          <span className="mx-2">›</span>
          <span className="text-navy-900 font-medium">{title}</span>
        </nav>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="heading-2 text-navy-900 mb-4">{title}</h1>
          <p className="text-xl text-slate-700 mb-6">{subtitle}</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-navy-100 text-navy-700 rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {children}
        </motion.div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-slate-200 grid md:grid-cols-2 gap-6"
        >
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.id}`}
              className="card group hover:shadow-lg transition-all p-6"
            >
              <div className="text-sm text-slate-600 mb-2">{t('projectLayout.navigation.prev')}</div>
              <div className="text-lg font-semibold text-navy-900 group-hover:text-navy-700 transition-colors">
                {prevProject.title}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.id}`}
              className="card group hover:shadow-lg transition-all p-6 text-right"
            >
              <div className="text-sm text-slate-600 mb-2">{t('projectLayout.navigation.next')}</div>
              <div className="text-lg font-semibold text-navy-900 group-hover:text-navy-700 transition-colors">
                {nextProject.title}
              </div>
            </Link>
          )}
        </motion.div>

        {/* Back to projects */}
        <div className="mt-8 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-navy-900 transition-colors"
          >
            {t('projectLayout.navigation.back')}
          </Link>
        </div>
      </div>
    </div>
  )
}

