import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

// Mapping des logos pour chaque projet/expérience
const getLogoPath = (slug: string): string | null => {
  const logoMap: Record<string, string> = {
    'race-lock': '/images/Logos/Logo_R&L.avif',
    'skyvioo': '/images/Logos/Logo_Skyvioo.avif',
    'microsoft-2017': '/images/Logos/Logo_Microsoft.avif',
    '4hirschauer': '/images/Logos/Logo_4hirschauer-1.avif',
    'stmicroelectronics': '/images/Logos/Logo_STM.avif',
    'innovation-defense': '/images/Logos/Logo_Ministere_des_armees.avif',
    'pianopatch': '/images/Logos/Kistarter-PianoPatch.avif',
    'aquaboulevard': '/images/Logos/Logo_Aquaboulevard.avif',
    'triathlon': '/images/Logos/FFTRI_logo.png',
  }
  return logoMap[slug] || null
}

interface PortfolioItem {
  id: string
  key: string
  type: 'PROJECT' | 'EXPERIENCE'
  slug: string
  featured?: boolean
}

export default function Portfolio() {
  const [filter, setFilter] = useState<'ALL' | 'PROJECT' | 'EXPERIENCE'>('ALL')
  const { t } = useTranslation('common')

  const portfolioItems: PortfolioItem[] = [
    { id: 'race-lock', key: 'raceLock', type: 'PROJECT', slug: 'race-lock', featured: true },
    { id: 'skyvioo', key: 'skyvioo', type: 'EXPERIENCE', slug: 'skyvioo' },
    { id: 'microsoft-2017', key: 'microsoft2017', type: 'EXPERIENCE', slug: 'microsoft-2017' },
    { id: 'aquaboulevard', key: 'aquaboulevard', type: 'EXPERIENCE', slug: 'aquaboulevard' },
    { id: 'triathlon', key: 'triathlon', type: 'EXPERIENCE', slug: 'triathlon', featured: true },
    { id: '4hirschauer', key: 'fourHirschauer', type: 'PROJECT', slug: '4hirschauer', featured: true },
    { id: 'stmicro', key: 'stmicro', type: 'EXPERIENCE', slug: 'stmicroelectronics', featured: true },
    { id: '24h-defense', key: 'innovationDefense', type: 'PROJECT', slug: 'innovation-defense' },
    { id: 'pianopatch', key: 'pianopatch', type: 'PROJECT', slug: 'pianopatch' },
  ]

  const filteredItems = portfolioItems.filter(item => 
    filter === 'ALL' || item.type === filter
  )

  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="container max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="heading-2 text-navy-900 mb-4">
            {t('portfolio.page.title')}
          </h1>
          <p className="text-xl text-slate-700 max-w-3xl mx-auto mb-8">
            {t('portfolio.page.subtitle')}
          </p>

          {/* Filtres */}
          <div className="flex justify-center gap-3">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                filter === 'ALL'
                  ? 'bg-navy-900 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-navy-900'
              }`}
            >
              {t('portfolio.filters.labelAllCount', {
                count: portfolioItems.length,
              })}
            </button>
            <button
              onClick={() => setFilter('PROJECT')}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                filter === 'PROJECT'
                  ? 'bg-navy-900 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-navy-900'
              }`}
            >
              {t('portfolio.filters.labelProjectsCount', {
                count: portfolioItems.filter(i => i.type === 'PROJECT').length,
              })}
            </button>
            <button
              onClick={() => setFilter('EXPERIENCE')}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                filter === 'EXPERIENCE'
                  ? 'bg-navy-900 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-navy-900'
              }`}
            >
              {t('portfolio.filters.labelExperiencesCount', {
                count: portfolioItems.filter(i => i.type === 'EXPERIENCE').length,
              })}
            </button>
          </div>
        </motion.div>

        {/* Liste des items */}
        <div className="space-y-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`card hover:shadow-xl transition-all group ${
                item.featured ? 'ring-2 ring-navy-200' : ''
              }`}
            >
              <div className="grid md:grid-cols-3 gap-6">
                {/* Colonne gauche : Info basiques */}
                <div className="md:col-span-1">
                  {item.featured && (
                    <div className="flex items-center gap-2 mb-3">
                      <svg className="w-4 h-4 text-amber-500 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-xs font-medium text-amber-600">Mise en avant</span>
                    </div>
                  )}
                  {/* Logo */}
                  {getLogoPath(item.slug) && (
                    <div className="mb-4">
                      <img
                        src={getLogoPath(item.slug)!}
                        alt={`Logo ${t(`portfolio.items.${item.key}.title`)}`}
                        className="h-16 w-auto object-contain"
                        loading="lazy"
                        onError={(e) => {
                          // Cacher l'image si elle ne charge pas
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-navy-900 mb-2">
                    {t(`portfolio.items.${item.key}.title`)}
                  </h3>
                  <p className="text-sm font-medium text-slate-600 mb-2">
                    {t(`portfolio.items.${item.key}.organization`)}
                  </p>
                  <p className="text-xs text-slate-500 mb-4">
                    {t(`portfolio.items.${item.key}.period`)}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {(t(`portfolio.items.${item.key}.tags`, {
                      returnObjects: true,
                    }) as string[]).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      item.type === 'PROJECT'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {item.type === 'PROJECT'
                      ? t('portfolio.labels.projectType')
                      : t('portfolio.labels.experienceType')}
                  </span>
                </div>

                {/* Colonne milieu : Description + achievements */}
                <div className="md:col-span-2">
                  <p className="text-base text-slate-700 leading-relaxed mb-6">
                    {t(`portfolio.items.${item.key}.description`)}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-navy-900 mb-3">
                      {t('portfolio.labels.achievementsTitle')}
                    </h4>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {(t(`portfolio.items.${item.key}.achievements`, {
                        returnObjects: true,
                      }) as string[]).map((achievement, i) => (
                        <li key={i} className="text-sm text-slate-700">
                          ✓ {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/projects/${item.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 text-white rounded-lg font-medium hover:bg-navy-800 transition-colors group-hover:shadow-lg"
                  >
                    {t('portfolio.labels.viewFull')}
                    <span className="group-hover:translate-x-1 transition-transform">
                      {t('portfolio.labels.arrow')}
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

