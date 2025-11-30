import ProjectLayout from '../../components/ProjectLayout'
import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { markdownToHtml } from '../../utils/markdownToHtml'

export default function RaceLock() {
  const [selectedJournal, setSelectedJournal] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const imageRef = useRef<HTMLImageElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Réinitialiser zoom et position quand on change d'image
  useEffect(() => {
    if (selectedJournal) {
      setZoom(1)
      setPosition({ x: 0, y: 0 })
    }
  }, [selectedJournal])

  // Gestion du zoom avec la molette
  useEffect(() => {
    if (!selectedJournal || !containerRef.current) return

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      const delta = e.deltaY > 0 ? -0.1 : 0.1
      setZoom((prev) => Math.max(0.5, Math.min(5, prev + delta)))
    }

    containerRef.current.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      containerRef.current?.removeEventListener('wheel', handleWheel)
    }
  }, [selectedJournal])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true)
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(5, prev + 0.5))
  }

  const handleZoomOut = () => {
    setZoom((prev) => {
      const newZoom = Math.max(0.5, prev - 0.5)
      if (newZoom <= 1) {
        setPosition({ x: 0, y: 0 })
      }
      return newZoom
    })
  }

  const handleResetZoom = () => {
    setZoom(1)
    setPosition({ x: 0, y: 0 })
  }
  
  const { t } = useTranslation('common')
  
  return (
    <ProjectLayout
      title={t('project.raceLock.hero.title')}
      subtitle={t('project.raceLock.hero.subtitle')}
      tags={['Hardware', '3D', 'Innovation', 'Brevet', 'Industrialisation', 'Entrepreneuriat']}
      prevProject={{ id: 'microsoft-2017', title: 'Stage Microsoft' }}
      nextProject={{ id: '4hirschauer', title: 'Plateforme 4hirschauer' }}
    >
      <div className="space-y-16">
        {/* Hero avec logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="w-64 h-32 flex items-center justify-center">
            <img
              src="/images/R&L/Logo_FondBlanc.png"
              alt={t('project.raceLock.hero.logoAlt')}
              className="max-w-full max-h-full object-contain"
              loading="eager"
            />
          </div>
          <div className="text-center">
            <a
              href="https://raceandlock.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <span>{t('project.raceLock.hero.visitSite')}</span>
              <span>→</span>
            </a>
          </div>
        </motion.div>

        {/* Vidéo démo - au début, plus petite, autoplay et loop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="w-full max-w-2xl rounded-2xl overflow-hidden bg-black shadow-lg">
            <video
              src="/images/R&L/R&L Demo Rapide.mp4"
              controls
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto"
              poster="/images/R&L/Logo_FondBlanc.png"
            >
              {t('project.raceLock.video.notSupported')}
            </video>
          </div>
        </motion.div>

        {/* MA CONTRIBUTION EN PREMIER - Focus portfolio */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.raceLock.contribution.title')}</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.raceLock.contribution.conception3d.title')}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.raceLock.contribution.conception3d.items', {
                  returnObjects: true,
                }) as string[]).map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.raceLock.contribution.prototyping.title')}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.raceLock.contribution.prototyping.items', {
                  returnObjects: true,
                }) as string[]).map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.raceLock.contribution.industrialization.title')}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.raceLock.contribution.industrialization.items', {
                  returnObjects: true,
                }) as string[]).map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.raceLock.contribution.ip.title')}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.raceLock.contribution.ip.items', {
                  returnObjects: true,
                }) as string[]).map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Images côte à côte - Vue Transparente et Guidon&RL */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-lg">
              <img
                src="/images/R&L/Vue Transparente de la fixation.png"
                alt={t('project.raceLock.contribution.images.transparentViewAlt')}
                className="w-full h-auto"
                loading="eager"
              />
            </div>
            <div className="rounded-2xl overflow-hidden bg-transparent flex items-center justify-center">
              <img
                src="/images/R&L/Guidon&RL.png"
                alt={t('project.raceLock.contribution.images.handlebarAlt')}
                className="w-full h-auto"
                style={{ transform: 'rotate(180deg)' }}
                loading="eager"
              />
            </div>
          </div>
        </motion.section>

        {/* Storytelling - L'origine */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 md:p-12"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.raceLock.origin.title')}</h2>
          <div className="space-y-4 text-slate-700 leading-relaxed">
            <p dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.raceLock.origin.p1')) }} />
            <p dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.raceLock.origin.p2')) }} />
            <p dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.raceLock.origin.p3')) }} />
          </div>
        </motion.section>

        {/* Principe de fonctionnement avec schéma */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.raceLock.principle.title')}</h2>
          
          {/* Schéma éclaté - Essayer plusieurs chemins */}
          <div className="mb-8 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-lg flex justify-center p-4">
            <img
              src="/images/R&L/RL_Eclate_avec_1234.png"
              alt={t('project.raceLock.principle.diagramAlt')}
              className="max-w-full h-auto max-h-[500px] w-auto object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                // Fallback vers le fichier avec accent
                if (!target.dataset.tried1) {
                  target.dataset.tried1 = 'true';
                  target.src = "/images/R&L/R&L Eclaté avec 1,2,3,4.png";
                } else if (!target.dataset.tried2) {
                  target.dataset.tried2 = 'true';
                  target.src = "/images/R&L/R&L Eclaté avec 1,2,3,4.png";
                }
              }}
            />
          </div>

          {/* Explication détaillée */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="card">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-2">{t('project.raceLock.principle.step1.title')}</h3>
                  <p className="text-sm text-slate-700">
                    {t('project.raceLock.principle.step1.description')}
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-2">{t('project.raceLock.principle.step2.title')}</h3>
                  <p className="text-sm text-slate-700">
                    {t('project.raceLock.principle.step2.description')}
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-2">{t('project.raceLock.principle.step3.title')}</h3>
                  <p className="text-sm text-slate-700">
                    {t('project.raceLock.principle.step3.description')}
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-2">{t('project.raceLock.principle.step4.title')}</h3>
                  <p className="text-sm text-slate-700">
                    {t('project.raceLock.principle.step4.description')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Étapes d'assemblage */}
          <div className="card bg-gradient-to-br from-blue-50 to-white">
            <h3 className="font-semibold text-navy-900 mb-4">{t('project.raceLock.principle.assembly.title')}</h3>
            <ol className="space-y-3 text-sm text-slate-700">
              {(t('project.raceLock.principle.assembly.steps', {
                returnObjects: true,
              }) as string[]).map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </motion.section>

        {/* Les 3 usages */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.raceLock.threeInOne.title')}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card bg-gradient-to-br from-red-50 to-white">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="font-semibold text-navy-900 mb-2">{t('project.raceLock.threeInOne.parking.title')}</h3>
              <p className="text-sm text-slate-700">
                {t('project.raceLock.threeInOne.parking.description')}
              </p>
            </div>

            <div className="card bg-gradient-to-br from-green-50 to-white">
              <div className="text-4xl mb-4">🚴</div>
              <h3 className="font-semibold text-navy-900 mb-2">{t('project.raceLock.threeInOne.urban.title')}</h3>
              <p className="text-sm text-slate-700">
                {t('project.raceLock.threeInOne.urban.description')}
              </p>
            </div>

            <div className="card bg-gradient-to-br from-blue-50 to-white">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="font-semibold text-navy-900 mb-2">{t('project.raceLock.threeInOne.sport.title')}</h3>
              <p className="text-sm text-slate-700">
                {t('project.raceLock.threeInOne.sport.description')}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Avantages */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-navy-50 to-blue-50 rounded-2xl p-8 md:p-12"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.raceLock.advantages.title')}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {(t('project.raceLock.advantages.items', {
                returnObjects: true,
              }) as string[]).slice(0, 3).map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <p className="text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(item) }} />
                </div>
              ))}
            </div>
            <div className="space-y-4">
              {(t('project.raceLock.advantages.items', {
                returnObjects: true,
              }) as string[]).slice(3).map((item, i) => (
                <div key={i + 3} className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <p className="text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(item) }} />
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Résultats & Impact */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.raceLock.results.title')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-8">
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">{t('project.raceLock.results.stats.patent.value')}</div>
              <div className="text-sm text-slate-700 font-semibold">{t('project.raceLock.results.stats.patent.label')}</div>
              <div className="text-xs text-slate-600 mt-1">{t('project.raceLock.results.stats.patent.subtitle')}</div>
            </div>
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">{t('project.raceLock.results.stats.units.value')}</div>
              <div className="text-sm text-slate-700 font-semibold">{t('project.raceLock.results.stats.units.label')}</div>
              <div className="text-xs text-slate-600 mt-1">{t('project.raceLock.results.stats.units.subtitle')}</div>
            </div>
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">{t('project.raceLock.results.stats.iterations.value')}</div>
              <div className="text-sm text-slate-700 font-semibold">{t('project.raceLock.results.stats.iterations.label')}</div>
              <div className="text-xs text-slate-600 mt-1">{t('project.raceLock.results.stats.iterations.subtitle')}</div>
            </div>
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">{t('project.raceLock.results.stats.moovjee.value')}</div>
              <div className="text-sm text-slate-700 font-semibold">{t('project.raceLock.results.stats.moovjee.label')}</div>
              <div className="text-xs text-slate-600 mt-1">{t('project.raceLock.results.stats.moovjee.subtitle')}</div>
            </div>
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">{t('project.raceLock.results.stats.press.value')}</div>
              <div className="text-sm text-slate-700 font-semibold">{t('project.raceLock.results.stats.press.label')}</div>
              <div className="text-xs text-slate-600 mt-1">{t('project.raceLock.results.stats.press.subtitle')}</div>
            </div>
          </div>

          {/* Salons et médias */}
          <div className="card bg-gradient-to-br from-slate-50 to-white mb-6">
            <h3 className="font-semibold text-navy-900 mb-4">{t('project.raceLock.results.presentations.title')}</h3>
            <div className="space-y-3 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">→</span>
                <div>{t('project.raceLock.results.presentations.veloParis')}</div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">→</span>
                <div>
                  <strong className="text-navy-900">Frandroid</strong> —{' '}
                  <a 
                    href="https://www.frandroid.com/survoltes/velo-electrique/2595879_on-a-vu-ce-cadenas-velo-3-en-1-quon-a-trouve-ultra-pratique-et-pas-forcement-tres-cher"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {t('project.raceLock.results.presentations.frandroid.link')}
                  </a>
                  {' '}{t('project.raceLock.results.presentations.frandroid.suffix')}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">→</span>
                <div>{t('project.raceLock.results.presentations.moovjee')}</div>
              </div>
            </div>
          </div>

          {/* Journaux locaux - Projet familial entrepreneurial */}
          <div className="card bg-gradient-to-br from-blue-50 to-white">
            <h3 className="font-semibold text-navy-900 mb-4">{t('project.raceLock.results.local.title')}</h3>
            <p className="text-sm text-slate-700 mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.raceLock.results.local.description')) }} />
            <div className="grid md:grid-cols-3 gap-4">
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedJournal('/images/R&L/Journal de Vanves.png')}
              >
                <img
                  src="/images/R&L/Journal de Vanves.png"
                  alt={t('project.raceLock.results.local.journalAlt.vanves')}
                  className="w-full h-auto"
                />
              </div>
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedJournal('/images/R&L/Journal de Issy Les Moulineaux.png')}
              >
                <img
                  src="/images/R&L/Journal de Issy Les Moulineaux.png"
                  alt={t('project.raceLock.results.local.journalAlt.issy')}
                  className="w-full h-auto"
                />
              </div>
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedJournal('/images/R&L/Journal de Clamart.png')}
              >
                <img
                  src="/images/R&L/Journal de Clamart.png"
                  alt={t('project.raceLock.results.local.journalAlt.clamart')}
                  className="w-full h-auto"
                />
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2 text-center">
              {t('project.raceLock.results.local.clickToZoom')}
            </p>
            <p className="text-xs text-slate-600 mt-4 italic">
              {t('project.raceLock.results.local.note')}
            </p>
          </div>
        </motion.section>

        {/* Stack technique */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.raceLock.techStack.title')}</h2>
          <div className="flex flex-wrap gap-3">
            {(t('project.raceLock.techStack.items', {
              returnObjects: true,
            }) as string[]).map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.section>

        {/* Réflexion personnelle */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-slate-50 to-white border-2 border-blue-200"
        >
          <h2 className="heading-3 text-navy-900 mb-4">{t('project.raceLock.reflection.title')}</h2>
          <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.raceLock.reflection.p1')) }} />
          <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.raceLock.reflection.p2')) }} />
          <p className="text-slate-700 leading-relaxed italic">
            {t('project.raceLock.reflection.p3')}
          </p>
        </motion.section>
      </div>

      {/* Modal pour agrandir les journaux avec zoom */}
      {selectedJournal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95"
          onClick={() => setSelectedJournal(null)}
        >
          <div
            ref={containerRef}
            className="absolute inset-0 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{ cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
          >
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                transform: `translate(${position.x}px, ${position.y}px)`,
                transition: isDragging ? 'none' : 'transform 0.1s ease-out',
              }}
            >
              <img
                ref={imageRef}
                src={selectedJournal}
                alt={t('project.raceLock.modal.journalAlt')}
                className="max-w-none rounded-lg shadow-2xl select-none"
                style={{
                  transform: `scale(${zoom})`,
                  maxWidth: 'none',
                  width: 'auto',
                  height: 'auto',
                  maxHeight: '100vh',
                }}
                draggable={false}
              />
            </div>

            {/* Contrôles de zoom */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleZoomIn()
                }}
                className="bg-white/90 hover:bg-white text-navy-900 rounded-lg p-2 shadow-lg transition-colors"
                aria-label={t('project.raceLock.modal.zoom')}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleZoomOut()
                }}
                className="bg-white/90 hover:bg-white text-navy-900 rounded-lg p-2 shadow-lg transition-colors"
                aria-label={t('project.raceLock.modal.zoomOut')}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 12H4"
                  />
                </svg>
              </button>
              {zoom > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleResetZoom()
                  }}
                  className="bg-white/90 hover:bg-white text-navy-900 rounded-lg p-2 shadow-lg transition-colors text-xs"
                  aria-label={t('project.raceLock.modal.reset')}
                >
                  {t('project.raceLock.modal.reset')}
                </button>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedJournal(null)
                }}
                className="bg-white/90 hover:bg-white text-navy-900 rounded-lg p-2 shadow-lg transition-colors"
                aria-label={t('project.raceLock.modal.close')}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Indicateur de zoom */}
            {zoom > 1 && (
              <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg text-sm z-10">
                {t('project.raceLock.modal.zoomIndicator', { percent: Math.round(zoom * 100) })}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </ProjectLayout>
  )
}
