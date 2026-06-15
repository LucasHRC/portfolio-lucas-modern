import { useTranslation } from 'react-i18next'

interface TagFilterProps {
  allTags: string[]
  activeTags: string[]
  onTagToggle: (tag: string) => void
  tagCounts: Record<string, number>
}

export default function TagFilter({
  allTags,
  activeTags,
  onTagToggle,
  tagCounts,
}: TagFilterProps) {
  const { t } = useTranslation('common')

  if (allTags.length === 0) return null

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-medium text-slate-600">
          {t('portfolio.labels.filterByTags')}
        </p>
        {activeTags.length > 0 && (
          <button
            onClick={() => activeTags.forEach(onTagToggle)}
            className="text-xs text-slate-500 hover:text-navy-900 transition-colors"
          >
            {t('portfolio.labels.clearFilters')}
          </button>
        )}
      </div>
      
      {/* Tags scrollables sur mobile, wrap sur desktop */}
      <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible scrollbar-hide">
        {allTags.map((tag) => {
          const isActive = activeTags.includes(tag)
          const count = tagCounts[tag] || 0

          return (
            <button
              key={tag}
              onClick={() => onTagToggle(tag)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-navy-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tag}
              <span
                className={`ml-1.5 text-xs ${
                  isActive ? 'text-slate-300' : 'text-slate-400'
                }`}
              >
                ({count})
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}





