import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ThreeAvatar from '../components/ThreeAvatar'

// ⚠️ Page d'accueil volontairement simplifiée pour garantir une lisibilité maximale
// TOUT le texte important est en noir pur via les classes Tailwind (`text-black`, `bg-black`)

export default function Home() {
  const { t, i18n } = useTranslation('common')

  const currentLang = i18n.language === 'en' ? 'en' : 'fr'

  const handleChangeLanguage = (lng: 'fr' | 'en') => {
    if (lng === currentLang) return
    i18n.changeLanguage(lng)
  }

  return (
    <section className="min-h-screen flex flex-col bg-white overflow-x-hidden">
      <div className="container flex-1 flex flex-col py-4 sm:py-6 lg:py-8">
        {/* Zone principale avec texte et statue */}
        <div className="flex-1 grid lg:grid-cols-2 gap-2 sm:gap-4 lg:gap-8">
          {/* Colonne gauche : Bloc texte uniquement */}
          <div className="flex flex-col justify-center order-2 lg:order-1 px-2 sm:px-4">
            <div className="flex items-center justify-center">
              <div className="text-center lg:text-left w-full max-w-2xl">
                <div className="flex items-center justify-between mb-3 sm:mb-4 flex-wrap gap-2">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-black">
                    {t('home.hero.title')}
                  </h1>

                  {/* Switch de langue discret */}
                  <div className="ml-2 lg:ml-4 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1 shadow-sm text-[10px] lg:text-[11px]">
                    <span className="text-slate-500 hidden sm:inline">{t('home.language.label')}</span>
                    <button
                      type="button"
                      onClick={() => handleChangeLanguage('fr')}
                      className={`px-2 py-0.5 rounded-full ${
                        currentLang === 'fr'
                          ? 'bg-black text-white'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {t('home.language.fr')}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleChangeLanguage('en')}
                      className={`px-2 py-0.5 rounded-full ${
                        currentLang === 'en'
                          ? 'bg-black text-white'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {t('home.language.en')}
                    </button>
                  </div>
                </div>

                <div className="mb-3 sm:mb-4">
                  <span className="block mt-2 text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-black">
                    {t('home.hero.subtitle')}
                  </span>
                </div>

                <p className="mb-3 sm:mb-4 text-sm sm:text-base lg:text-lg leading-relaxed font-semibold text-black">
                  {t('home.hero.p1')}
                </p>

                <p className="mb-4 sm:mb-6 text-xs sm:text-sm leading-relaxed font-medium text-black">
                  {t('home.hero.p2')}
                  <br />
                  <br />
                  {t('home.hero.p3')}
                </p>

                <div className="flex flex-wrap gap-2 sm:gap-3 justify-center lg:justify-start">
                  <Link
                    to="/about"
                    className="px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 lg:py-3 rounded-lg font-semibold text-xs sm:text-sm lg:text-sm bg-black text-white hover:bg-black/90 transition-colors shadow-lg"
                  >
                    {t('home.hero.ctaAbout')}
                  </Link>
                  <Link
                    to="/portfolio"
                    className="px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 lg:py-3 rounded-lg font-semibold text-xs sm:text-sm lg:text-sm bg-white text-black border-2 border-black hover:bg-slate-50 transition-colors shadow-lg"
                  >
                    {t('home.hero.ctaPortfolio')}
                  </Link>
                  <a
                    href="mailto:lucas.hirschauer@gmail.com"
                    className="px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 lg:py-3 rounded-lg font-semibold text-xs sm:text-sm lg:text-sm bg-white text-black border-2 border-black hover:bg-slate-50 transition-colors shadow-lg"
                  >
                    {t('home.hero.ctaContact')}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne droite : Statue - optimisée pour mobile */}
          <div className="flex items-center justify-center order-1 lg:order-2 pb-2 sm:pb-4 lg:pb-8 overflow-visible">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-full h-[50vh] sm:h-[60vh] lg:h-[70vh] max-w-none mx-auto relative overflow-visible"
            >
              <ThreeAvatar />
            </motion.div>
          </div>
        </div>

        {/* Stats en bas - adaptatif selon la taille d'écran */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-4 sm:mt-6 lg:mt-8 flex items-center justify-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 w-full max-w-4xl px-4">
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold mb-1 text-black">10+</div>
              <div className="text-[10px] sm:text-xs font-semibold text-black">
                {t('home.stats.p1Label')}
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold mb-1 text-black">1</div>
              <div className="text-[10px] sm:text-xs font-semibold text-black">
                {t('home.stats.p2Label')}
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold mb-1 text-black">4</div>
              <div className="text-[10px] sm:text-xs font-semibold text-black">
                {t('home.stats.p3Label')}
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold mb-1 text-black">5+</div>
              <div className="text-[10px] sm:text-xs font-semibold text-black">
                {t('home.stats.p4Label')}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Texte objectif - juste en dessous des stats */}
        <div className="text-center mt-2 sm:mt-3 pb-4 sm:pb-6">
          <p className="text-[10px] sm:text-xs text-slate-400 font-light px-4">
            {t('home.stats.objective')}
          </p>
        </div>
      </div>
    </section>
  )
}

