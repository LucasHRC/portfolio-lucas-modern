import ProjectLayout from '../../components/ProjectLayout'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { markdownToHtml } from '../../utils/markdownToHtml'

export default function Triathlon() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const { t } = useTranslation('common')
  return (
    <ProjectLayout
      title={t('project.triathlon.title')}
      subtitle={t('project.triathlon.subtitle')}
      tags={['Sport', 'Performance', 'Coaching', 'Discipline', 'Endurance', 'Leadership']}
      prevProject={{ id: 'aquaboulevard', title: 'Aquaboulevard' }}
      nextProject={{ id: 'race-lock', title: 'Race&Lock' }}
    >
      <div className="space-y-16">
        {/* Logo FFTRI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-xl bg-white p-8 flex items-center justify-center">
            <img
              src="/images/Logos/FFTRI_logo.png"
              alt={t('project.triathlon.logoAlt')}
              className="w-full h-auto max-h-32 object-contain"
              loading="eager"
            />
          </div>
        </motion.div>

        {/* Introduction — Section d'accroche */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 md:p-12"
        >
          <div className="prose max-w-none">
            <p className="text-slate-700 leading-relaxed mb-4 text-lg" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.triathlon.hero.p1')) }} />
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.triathlon.hero.p2')}
            </p>
            <p className="text-slate-700 leading-relaxed">
              {t('project.triathlon.hero.p3')}
            </p>
          </div>
        </motion.section>

        {/* Histoire complète — Le récit */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-3 text-navy-900 mb-8">{t('project.triathlon.histoire.title')}</h2>

          {/* 2.1. La genèse */}
          <div className="card mb-8">
            <h3 className="font-semibold text-navy-900 mb-4 text-lg">{t('project.triathlon.histoire.genese.title')}</h3>
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.triathlon.histoire.genese.p1')}
            </p>
            <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.triathlon.histoire.genese.p2')) }} />
            <p className="text-slate-700 leading-relaxed">
              {t('project.triathlon.histoire.genese.p3')}
            </p>
          </div>

          {/* 2.2. La découverte du triathlon */}
          <div className="card mb-8">
            <h3 className="font-semibold text-navy-900 mb-4 text-lg">{t('project.triathlon.histoire.decouverte.title')}</h3>
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.triathlon.histoire.decouverte.p1')}
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.triathlon.histoire.decouverte.p2')}
            </p>
            <p className="text-slate-700 leading-relaxed">
              {t('project.triathlon.histoire.decouverte.p3')}
            </p>
          </div>

          {/* 2.3. Les années de structuration */}
          <div className="card mb-8">
            <h3 className="font-semibold text-navy-900 mb-4 text-lg">{t('project.triathlon.histoire.structuration.title')}</h3>
            <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.triathlon.histoire.structuration.p1')) }} />
            <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.triathlon.histoire.structuration.p2')) }} />
            <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.triathlon.histoire.structuration.p3')) }} />
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.triathlon.histoire.structuration.p4')}
            </p>
            
            {/* Images stages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex justify-center"
              >
                <div 
                  className="w-full rounded-lg overflow-hidden border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setSelectedImage('/images/Triathlon/Course_Stage_Belambra.avif')}
                >
                  <img
                    src="/images/Triathlon/Course_Stage_Belambra.avif"
                    alt={t('project.triathlon.histoire.structuration.stageBelambraAlt')}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex justify-center"
              >
                <div 
                  className="w-full rounded-lg overflow-hidden border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setSelectedImage('/images/Triathlon/Moi-et-velo.avif')}
                >
                  <img
                    src="/images/Triathlon/Moi-et-velo.avif"
                    alt={t('project.triathlon.histoire.structuration.veloNiceAlt')}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* 2.4. La performance nationale — Timeline design */}
          <div className="card mb-8">
            <h3 className="font-semibold text-navy-900 mb-6 text-lg">{t('project.triathlon.histoire.performance.title')}</h3>
            <p className="text-slate-700 leading-relaxed mb-8" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.triathlon.histoire.performance.p1')) }} />
            
            {/* Timeline visuelle */}
            <div className="relative">
              {/* Ligne verticale */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-navy-300 to-blue-200 md:left-1/2 md:-translate-x-0.5" />
              
              <div className="space-y-8">
                {/* Étape 1 : Préparation */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative flex items-start gap-6 md:gap-8"
                >
                  <div className="flex-shrink-0 w-16 md:w-1/2 flex items-start justify-end md:justify-center">
                    <div className="w-4 h-4 rounded-full bg-navy-900 border-4 border-white shadow-md absolute left-6 md:left-1/2 md:-translate-x-1/2" />
                  </div>
                  <div className="md:w-1/2 pt-1">
                    <div className="text-sm font-semibold text-navy-900 mb-2">{t('project.triathlon.histoire.performance.timeline.preparation.title')}</div>
                    <p className="text-sm text-slate-700 mb-3" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.triathlon.histoire.performance.timeline.preparation.text')) }} />
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div 
                        className="rounded border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity overflow-hidden"
                        onClick={() => setSelectedImage('/images/Triathlon/prepas-avant-depart-france.avif')}
                      >
                        <img
                          src="/images/Triathlon/prepas-avant-depart-france.avif"
                          alt={t('project.triathlon.histoire.performance.timeline.preparation.coachAlt')}
                          className="w-full h-auto block"
                          loading="lazy"
                        />
                      </div>
                      <div 
                        className="rounded border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity overflow-hidden"
                        onClick={() => setSelectedImage('/images/Triathlon/groupe-france.avif')}
                      >
                        <img
                          src="/images/Triathlon/groupe-france.avif"
                          alt={t('project.triathlon.histoire.performance.timeline.preparation.groupeAlt')}
                          className="w-full h-auto block"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div 
                      className="rounded border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity overflow-hidden max-w-md"
                      onClick={() => setSelectedImage('/images/Triathlon/Champ_France_Tanguy.avif')}
                    >
                      <img
                        src="/images/Triathlon/Champ_France_Tanguy.avif"
                        alt={t('project.triathlon.histoire.performance.timeline.preparation.tanguyAlt')}
                        className="w-full h-auto block"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Étape 2 : Natation en mer */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative flex items-start gap-6 md:gap-8 md:flex-row-reverse"
                >
                  <div className="flex-shrink-0 w-16 md:w-1/2 flex items-start justify-end md:justify-center">
                    <div className="w-4 h-4 rounded-full bg-navy-900 border-4 border-white shadow-md absolute left-6 md:left-1/2 md:-translate-x-1/2" />
                  </div>
                  <div className="md:w-1/2 pt-1 text-right md:text-left">
                    <div className="text-sm font-semibold text-navy-900 mb-2">{t('project.triathlon.histoire.performance.timeline.natation.title')}</div>
                    <p className="text-sm text-slate-700 mb-3">
                      {t('project.triathlon.histoire.performance.timeline.natation.text')}
                    </p>
                  </div>
                </motion.div>

                {/* Étape 3 : Vélo */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative flex items-start gap-6 md:gap-8 md:flex-row-reverse"
                >
                  <div className="flex-shrink-0 w-16 md:w-1/2 flex items-start justify-end md:justify-center">
                    <div className="w-4 h-4 rounded-full bg-navy-900 border-4 border-white shadow-md absolute left-6 md:left-1/2 md:-translate-x-1/2" />
                  </div>
                  <div className="md:w-1/2 pt-1 text-right md:text-left">
                    <div className="text-sm font-semibold text-navy-900 mb-2">{t('project.triathlon.histoire.performance.timeline.velo.title')}</div>
                    <p className="text-sm text-slate-700 mb-3">
                      {t('project.triathlon.histoire.performance.timeline.velo.text')}
                    </p>
                    <div 
                      className="rounded border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity overflow-hidden max-w-md ml-auto md:ml-0"
                      onClick={() => setSelectedImage('/images/Triathlon/Champ_France_Dscend_Velo.avif')}
                    >
                      <img
                        src="/images/Triathlon/Champ_France_Dscend_Velo.avif"
                        alt={t('project.triathlon.histoire.performance.timeline.velo.descenteAlt')}
                        className="w-full h-auto block"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Étape 4 : Course / Relais */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative flex items-start gap-6 md:gap-8"
                >
                  <div className="flex-shrink-0 w-16 md:w-1/2 flex items-start justify-end md:justify-center">
                    <div className="w-4 h-4 rounded-full bg-navy-900 border-4 border-white shadow-md absolute left-6 md:left-1/2 md:-translate-x-1/2" />
                  </div>
                  <div className="md:w-1/2 pt-1">
                    <div className="text-sm font-semibold text-navy-900 mb-2">{t('project.triathlon.histoire.performance.timeline.course.title')}</div>
                    <p className="text-sm text-slate-700 mb-3">
                      {t('project.triathlon.histoire.performance.timeline.course.text')}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <div 
                        className="rounded border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity overflow-hidden"
                        onClick={() => setSelectedImage('/images/Triathlon/Champ_France_Course_Mer.avif')}
                      >
                        <img
                          src="/images/Triathlon/Champ_France_Course_Mer.avif"
                          alt={t('project.triathlon.histoire.performance.timeline.course.merAlt')}
                          className="w-full h-auto block object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div 
                        className="rounded border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity overflow-hidden"
                        onClick={() => setSelectedImage('/images/Triathlon/Plan_Rapproche_Course.avif')}
                      >
                        <img
                          src="/images/Triathlon/Plan_Rapproche_Course.avif"
                          alt={t('project.triathlon.histoire.performance.timeline.course.rapprocheAlt')}
                          className="w-full h-auto block object-cover"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            <p className="text-slate-700 leading-relaxed mt-8">
              {t('project.triathlon.histoire.performance.conclusion')}
            </p>
          </div>

          {/* 2.5. Classe Triathlon */}
          <div className="card mb-8">
            <h3 className="font-semibold text-navy-900 mb-4 text-lg">{t('project.triathlon.histoire.classe.title')}</h3>
            <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.triathlon.histoire.classe.p1')) }} />
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.triathlon.histoire.classe.p2')}
            </p>
            <p className="text-slate-700 leading-relaxed">
              {t('project.triathlon.histoire.classe.p3')}
            </p>
          </div>

          {/* 2.6. La transmission — coaching */}
          <div className="card mb-8">
            <h3 className="font-semibold text-navy-900 mb-4 text-lg">{t('project.triathlon.histoire.transmission.title')}</h3>
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.triathlon.histoire.transmission.p1')}
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.triathlon.histoire.transmission.p2')}
            </p>
            <p className="text-slate-700 leading-relaxed">
              {t('project.triathlon.histoire.transmission.p3')}
            </p>
          </div>

          {/* 2.7. Professionnalisation en sécurité */}
          <div className="card mb-8">
            <h3 className="font-semibold text-navy-900 mb-4 text-lg">{t('project.triathlon.histoire.professionnalisation.title')}</h3>
            <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.triathlon.histoire.professionnalisation.p1')) }} />
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.triathlon.histoire.professionnalisation.p2')}
            </p>
            <p className="text-slate-700 leading-relaxed">
              {t('project.triathlon.histoire.professionnalisation.p3')}
            </p>
          </div>

          {/* 2.8. Aujourd'hui */}
          <div className="card mb-8">
            <h3 className="font-semibold text-navy-900 mb-4 text-lg">{t('project.triathlon.histoire.aujourdhui.title')}</h3>
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.triathlon.histoire.aujourdhui.p1')}
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.triathlon.histoire.aujourdhui.p2')}
            </p>
            <p className="text-slate-700 leading-relaxed">
              {t('project.triathlon.histoire.aujourdhui.p3')}
            </p>
          </div>
        </motion.section>

        {/* Timeline */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-navy-50 to-blue-50 rounded-2xl p-8 md:p-12"
        >
          <h2 className="heading-3 text-navy-900 mb-8">{t('project.triathlon.timeline.title')}</h2>
          <div className="space-y-4">
            {(t('project.triathlon.timeline.items', { returnObjects: true }) as { period: string; text: string }[]).map((item: { period: string; text: string }, idx: number) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-24 text-sm font-semibold text-navy-900">{item.period}</div>
                <div className="text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(item.text) }} />
              </div>
            ))}
          </div>
        </motion.section>

        {/* Compétences transférables */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-3 text-navy-900 mb-8">{t('project.triathlon.competences.title')}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Bloc A */}
            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-3">{t('project.triathlon.competences.mental.title')}</h3>
              <ul className="text-sm text-slate-700 space-y-2">
                {(t('project.triathlon.competences.mental.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>

            {/* Bloc B */}
            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-3">{t('project.triathlon.competences.performance.title')}</h3>
              <ul className="text-sm text-slate-700 space-y-2">
                {(t('project.triathlon.competences.performance.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>

            {/* Bloc C */}
            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-3">{t('project.triathlon.competences.coaching.title')}</h3>
              <ul className="text-sm text-slate-700 space-y-2">
                {(t('project.triathlon.competences.coaching.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>

            {/* Bloc D */}
            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-3">{t('project.triathlon.competences.securite.title')}</h3>
              <ul className="text-sm text-slate-700 space-y-2">
                {(t('project.triathlon.competences.securite.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Images famille */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.triathlon.famille.title')}</h2>
          <p className="text-sm text-slate-600 mb-4 text-center">
            {t('project.triathlon.famille.description')}
          </p>
          <div className="grid grid-cols-2 gap-4 max-w-4xl mx-auto">
            <div 
              className="rounded-lg overflow-hidden border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => setSelectedImage('/images/Triathlon/Image_Famille_Sport.avif')}
            >
              <img
                src="/images/Triathlon/Image_Famille_Sport.avif"
                alt={t('project.triathlon.famille.sportAlt')}
                className="w-full h-auto block"
                loading="lazy"
              />
            </div>
            <div 
              className="rounded-lg overflow-hidden border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => setSelectedImage('/images/Triathlon/Famille_vacance_velo.avif')}
            >
              <img
                src="/images/Triathlon/Famille_vacance_velo.avif"
                alt={t('project.triathlon.famille.veloAlt')}
                className="w-full h-auto block"
                loading="lazy"
              />
            </div>
          </div>
        </motion.section>

        {/* Images début */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-4 max-w-4xl mx-auto"
        >
          <div 
            className="rounded-lg overflow-hidden border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setSelectedImage('/images/Triathlon/Gerardmer.avif')}
          >
            <img
              src="/images/Triathlon/Gerardmer.avif"
              alt={t('project.triathlon.images.gerardmerAlt')}
              className="w-full h-auto block"
              loading="lazy"
            />
          </div>
          <div 
            className="rounded-lg overflow-hidden border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setSelectedImage('/images/Triathlon/Pre_Depart_natation.avif')}
          >
            <img
              src="/images/Triathlon/Pre_Depart_natation.avif"
              alt={t('project.triathlon.images.departNatationAlt')}
              className="w-full h-auto block"
              loading="lazy"
            />
          </div>
        </motion.section>

        {/* Conclusion */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-navy-50 to-blue-50 rounded-2xl p-8 md:p-12"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.triathlon.conclusion.title')}</h2>
          <div className="prose max-w-none">
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.triathlon.conclusion.p1')}
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.triathlon.conclusion.p2')}
            </p>
            <p className="text-slate-700 leading-relaxed">
              {t('project.triathlon.conclusion.p3')}
            </p>
          </div>
        </motion.section>
      </div>

      {/* Modal lightbox pour agrandir les images */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-6xl max-h-[90vh] w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt={t('project.triathlon.images.modalAlt')}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl font-bold transition-colors"
              >
                {t('project.triathlon.images.close')}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ProjectLayout>
  )
}

