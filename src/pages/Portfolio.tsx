import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import ProjectCard from '../components/ProjectCard'
import TagFilter from '../components/TagFilter'

// Mapping des logos pour chaque projet/experience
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
  const [activeTags, setActiveTags] = useState<string[]>([])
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

  // Extraire les tags de chaque item
  const getItemTags = (itemKey: string): string[] => {
    try {
      return t(`portfolio.items.${itemKey}.tags`, { returnObjects: true }) as string[]
    } catch {
      return []
    }
  }

  // Calculer tous les tags uniques et leur compteur
  const { allTags, tagCounts } = useMemo(() => {
    const counts: Record<string, number> = {}
    
    portfolioItems.forEach((item) => {
      const tags = getItemTags(item.key)
      tags.forEach((tag) => {
        counts[tag] = (counts[tag] || 0) + 1
      })
    })

    // Trier par frequence decroissante
    const sortedTags = Object.keys(counts).sort((a, b) => counts[b] - counts[a])

    return { allTags: sortedTags, tagCounts: counts }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t])

  // Filtrer les items par type ET par tags
  const filteredItems = useMemo(() => {
    return portfolioItems.filter((item) => {
      // Filtre par type
      if (filter !== 'ALL' && item.type !== filter) return false

      // Filtre par tags (intersection)
      if (activeTags.length > 0) {
        const itemTags = getItemTags(item.key)
        const hasMatchingTag = activeTags.some((tag) => itemTags.includes(tag))
        if (!hasMatchingTag) return false
      }

      return true
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, activeTags, t])

  const handleTagToggle = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="container max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="heading-2 text-navy-900 mb-4">
            {t('portfolio.page.title')}
          </h1>
          <p className="text-xl text-slate-700 max-w-3xl mx-auto mb-8">
            {t('portfolio.page.subtitle')}
          </p>

          {/* Filtres par type */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-5 py-2 rounded-lg font-medium transition-all text-sm ${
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
              className={`px-5 py-2 rounded-lg font-medium transition-all text-sm ${
                filter === 'PROJECT'
                  ? 'bg-navy-900 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-navy-900'
              }`}
            >
              {t('portfolio.filters.labelProjectsCount', {
                count: portfolioItems.filter((i) => i.type === 'PROJECT').length,
              })}
            </button>
            <button
              onClick={() => setFilter('EXPERIENCE')}
              className={`px-5 py-2 rounded-lg font-medium transition-all text-sm ${
                filter === 'EXPERIENCE'
                  ? 'bg-navy-900 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-navy-900'
              }`}
            >
              {t('portfolio.filters.labelExperiencesCount', {
                count: portfolioItems.filter((i) => i.type === 'EXPERIENCE').length,
              })}
            </button>
          </div>
        </motion.div>

        {/* Filtres par tags */}
        <TagFilter
          allTags={allTags}
          activeTags={activeTags}
          onTagToggle={handleTagToggle}
          tagCounts={tagCounts}
        />

        {/* Compteur de resultats */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-slate-500">
            {t('portfolio.labels.projectsCount', { count: filteredItems.length })}
          </p>
          {activeTags.length > 0 && (
            <button
              onClick={() => setActiveTags([])}
              className="text-sm text-slate-500 hover:text-navy-900 transition-colors"
            >
              {t('portfolio.labels.clearFilters')}
            </button>
          )}
        </div>

        {/* Grille de projets */}
        {filteredItems.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <ProjectCard
                  key={item.id}
                  id={item.id}
                  itemKey={item.key}
                  type={item.type}
                  slug={item.slug}
                  featured={item.featured}
                  logoPath={getLogoPath(item.slug)}
                  tags={getItemTags(item.key)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-slate-500 text-lg">
              {t('portfolio.labels.noResults')}
            </p>
            <button
              onClick={() => {
                setFilter('ALL')
                setActiveTags([])
              }}
              className="mt-4 text-navy-900 font-medium hover:underline"
            >
              {t('portfolio.labels.clearFilters')}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
