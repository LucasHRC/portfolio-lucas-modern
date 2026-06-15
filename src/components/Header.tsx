import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

export default function Header() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const { t } = useTranslation('common')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { path: '/', label: t('header.nav.home') },
    { path: '/portfolio', label: t('header.nav.portfolio') },
    { path: '/neural-map', label: t('header.nav.neuralMap') },
    { path: '/contact', label: t('header.nav.contact') },
    { path: '/about', label: t('header.nav.about') },
  ]

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="container">
        <nav className="flex items-center justify-between h-20">
          {/* Logo + avatar */}
          <div className="flex items-center gap-3 relative z-10">
            <motion.button
              type="button"
              onClick={() => setProfileOpen(true)}
              initial={{ scale: 1.5 }}
              animate={{ scale: 1 }}
              transition={{ 
                duration: 0.6,
                ease: "easeOut",
                delay: 0.2
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center w-11 h-11 rounded-full overflow-hidden border border-slate-200 shadow-sm bg-white cursor-pointer"
            >
              <img
                src="/images/Photo_ProfiL_Detoure.png"
                alt={t('header.profile.avatarAlt')}
                className="w-full h-full object-cover object-top"
              />
            </motion.button>
            <Link to="/" className="flex items-center gap-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="font-bold text-2xl text-navy-900"
              >
                LH
              </motion.div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="relative"
              >
                <div className="flex flex-col items-center gap-1">
                  <span
                    className={`font-medium transition-colors duration-200 ${
                      location.pathname === item.path
                        ? 'text-navy-900'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    {item.label}
                  </span>
                  <AnimatePresence>
                    {location.pathname === item.path && (
                      <motion.span
                        layoutId="navbar-indicator"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="h-1 w-1 rounded-full bg-navy-900"
                      />
                    )}
                  </AnimatePresence>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden relative z-10"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <motion.span
                animate={{
                  rotate: mobileMenuOpen ? 45 : 0,
                  y: mobileMenuOpen ? 8 : 0,
                }}
                className="w-full h-0.5 bg-navy-900 origin-center"
              />
              <motion.span
                animate={{
                  opacity: mobileMenuOpen ? 0 : 1,
                }}
                className="w-full h-0.5 bg-navy-900"
              />
              <motion.span
                animate={{
                  rotate: mobileMenuOpen ? -45 : 0,
                  y: mobileMenuOpen ? -8 : 0,
                }}
                className="w-full h-0.5 bg-navy-900 origin-center"
              />
            </div>
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          height: mobileMenuOpen ? 'auto' : 0,
          opacity: mobileMenuOpen ? 1 : 0,
        }}
        className="md:hidden overflow-hidden bg-white border-t border-slate-200"
      >
        <div className="container py-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block py-2 text-sm font-medium ${
                location.pathname === item.path
                  ? 'text-navy-900'
                  : 'text-slate-600'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </motion.div>
      {/* Profile Modal */}
      <AnimatePresence>
        {profileOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setProfileOpen(false)}
          >
            <motion.div
              className="mx-4 max-w-md rounded-2xl bg-white p-6 shadow-xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-48 h-56 rounded-2xl overflow-hidden shadow-md">
                  <img
                    src="/images/Photo_Profil.JPG"
                    alt="Portrait de Lucas Hirschauer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="text-center space-y-2">
                  <h2 className="text-xl font-semibold text-navy-900">
                    {t('header.profile.name')}
                  </h2>
                  <p className="text-sm text-slate-600">
                    {t('header.profile.subtitle')}
                  </p>
                  <p className="text-sm text-slate-600">
                    {t('header.profile.bio')}
                  </p>
                </div>
                {/* Signature - protégée contre le téléchargement */}
                <div 
                  className="mt-2 w-full flex justify-center"
                  onContextMenu={(e) => e.preventDefault()}
                >
                  <div className="bg-white px-4 py-2 rounded-md border border-slate-200 relative select-none">
                    {/* Overlay transparent pour bloquer les interactions directes avec l'image */}
                    <div className="absolute inset-0 z-10" />
                    <img
                      src="/images/signature_LH.png"
                      alt={t('header.profile.signatureAlt')}
                      className="h-10 w-auto object-contain pointer-events-none"
                      draggable={false}
                      onDragStart={(e) => e.preventDefault()}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="mt-2 rounded-full bg-navy-900 px-5 py-2 text-sm font-medium text-white hover:bg-navy-800 transition-colors"
                >
                  {t('header.profile.close')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

