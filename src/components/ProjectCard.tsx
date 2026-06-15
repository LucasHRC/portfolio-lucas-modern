import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

interface ProjectCardProps {
  id: string
  itemKey: string
  type: 'PROJECT' | 'EXPERIENCE'
  slug: string
  featured?: boolean
  logoPath: string | null
  tags: string[]
}

export default function ProjectCard({
  itemKey,
  type,
  slug,
  featured,
  logoPath,
  tags,
}: ProjectCardProps) {
  const { t } = useTranslation('common')

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="group relative bg-white rounded-xl border border-slate-200 p-4 hover:shadow-lg transition-all cursor-pointer overflow-hidden"
    >
      <Link to={`/projects/${slug}`} className="block">
        {/* Header : Logo + Featured */}
        <div className="flex items-start justify-between mb-3">
          {logoPath ? (
            <img
              src={logoPath}
              alt={`Logo ${t(`portfolio.items.${itemKey}.title`)}`}
              className="h-10 w-auto object-contain"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          ) : (
            <div className="h-10" />
          )}
          {featured && (
            <svg className="w-4 h-4 text-amber-500 fill-current flex-shrink-0" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          )}
        </div>

        {/* Titre */}
        <h3 className="text-base font-bold text-navy-900 mb-1 line-clamp-1">
          {t(`portfolio.items.${itemKey}.title`)}
        </h3>

        {/* Organisation + Periode */}
        <p className="text-xs text-slate-500 mb-3 line-clamp-1">
          {t(`portfolio.items.${itemKey}.organization`)} — {t(`portfolio.items.${itemKey}.period`)}
        </p>

        {/* Tags (3 max) */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs"
            >
              {tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="px-2 py-0.5 bg-slate-50 text-slate-400 rounded text-xs">
              +{tags.length - 3}
            </span>
          )}
        </div>

        {/* Badge Type */}
        <span
          className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
            type === 'PROJECT'
              ? 'bg-slate-100 text-slate-700'
              : 'bg-slate-50 text-slate-600'
          }`}
        >
          {type === 'PROJECT'
            ? t('portfolio.labels.projectType')
            : t('portfolio.labels.experienceType')}
        </span>

        {/* Overlay au hover */}
        <div className="absolute inset-0 bg-navy-900/95 rounded-xl p-4 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between">
          <div>
            <h3 className="text-white font-bold text-base mb-2">
              {t(`portfolio.items.${itemKey}.title`)}
            </h3>
            <p className="text-slate-300 text-sm line-clamp-4">
              {t(`portfolio.items.${itemKey}.description`)}
            </p>
          </div>
          <div className="flex items-center gap-2 text-white text-sm font-medium">
            <span>{t('portfolio.labels.viewFull')}</span>
            <span className="group-hover:translate-x-1 transition-transform">{t('portfolio.labels.arrow')}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}





