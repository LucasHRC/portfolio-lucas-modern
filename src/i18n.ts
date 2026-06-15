import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// Imports des ressources de traduction
import frCommon from './locales/fr/common.json'
import enCommon from './locales/en/common.json'

const resources = {
  fr: {
    common: frCommon,
  },
  en: {
    common: enCommon,
  },
}

// Lecture de la langue sauvegardée dans le localStorage (si dispo)
const getInitialLanguage = () => {
  if (typeof window === 'undefined') return 'fr'

  const saved = window.localStorage.getItem('app_lang')
  if (saved === 'fr' || saved === 'en') return saved

  // Par défaut on reste en français
  return 'fr'
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getInitialLanguage(),
    fallbackLng: 'fr',
    ns: ['common'],
    defaultNS: 'common',
    interpolation: {
      escapeValue: false, // React se charge déjà de l'escaping
    },
  })

// Persistance de la langue dans le localStorage
if (typeof window !== 'undefined') {
  i18n.on('languageChanged', (lng) => {
    try {
      window.localStorage.setItem('app_lang', lng)
    } catch {
      // On ignore les erreurs de stockage (mode privé, quota, etc.)
    }
  })
}

export default i18n








