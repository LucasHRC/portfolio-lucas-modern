import ProjectLayout from '../../components/ProjectLayout'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { markdownToHtml } from '../../utils/markdownToHtml'

export default function PianoPatch() {
  const { t } = useTranslation('common')
  return (
    <ProjectLayout
      title={t('project.pianoPatch.hero.title')}
      subtitle={t('project.pianoPatch.hero.subtitle')}
      tags={['Design produit', 'Eco-conception', 'Kickstarter', 'Quickstarter', 'Upcycling', 'Maroquinerie']}
      prevProject={{ id: 'innovation-defense', title: '24H Innovation Défense' }}
      nextProject={{ id: 'microsoft-2017', title: 'Stage Microsoft' }}
    >
      <div className="space-y-16 max-w-5xl mx-auto">
        {/* SECTION 0 — HERO SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6"
        >
          <div className="w-full rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/images/Pianopatch/PianoPatch_PhotoPrincipale.avif"
              alt="PianoPatch - Produit principal"
              className="w-full h-auto object-cover"
              loading="eager"
            />
          </div>
          <p className="text-lg text-slate-600 font-light tracking-wide">
            {t('project.pianoPatch.hero.tagline')}
          </p>
        </motion.section>

        {/* SECTION 1 — INTRO & STORY */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.pianoPatch.intro.p1')) }} />
          </div>

          <div className="w-full rounded-2xl overflow-hidden shadow-lg">
            <img
              src="/images/Pianopatch/Patch_Sur_Piano.avif"
              alt="PianoPatch sur piano"
              className="w-full h-auto"
            />
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-semibold text-navy-900 mb-4">{t('project.pianoPatch.intro.challengeTitle')}</h2>
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 border border-amber-100">
              <p className="text-base text-slate-700 leading-relaxed mb-4">
                {t('project.pianoPatch.intro.challengeIntro')}
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.pianoPatch.intro.challengeItems', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    <span dangerouslySetInnerHTML={{ __html: markdownToHtml(item) }} />
                  </li>
                ))}
              </ul>
              <p className="text-base text-slate-700 leading-relaxed mt-4">
                {t('project.pianoPatch.intro.challengeConclusion')}
              </p>
            </div>
          </div>
        </motion.section>

        {/* SECTION 2 — PRODUCT EXPLANATION */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-semibold text-navy-900">{t('project.pianoPatch.product.title')}</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-slate-700 leading-relaxed">
              {t('project.pianoPatch.product.p1')}
            </p>
          </div>

          <div className="w-full rounded-2xl overflow-hidden shadow-lg">
            <img
              src="/images/Pianopatch/GIF_Poser-Retirer_Pianopatch.gif"
              alt="Démonstration pose et retrait PianoPatch"
              className="w-full h-auto"
            />
          </div>
        </motion.section>

        {/* SECTION 3 — ADVANTAGES */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-8"
        >
          <div className="card bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
            <h3 className="text-xl font-semibold text-navy-900 mb-4">{t('project.pianoPatch.advantages.learning.title')}</h3>
            <p className="text-base text-slate-700 leading-relaxed mb-4">
              {t('project.pianoPatch.advantages.learning.p1')}
            </p>
            <p className="text-base text-slate-700 leading-relaxed mb-4">
              {t('project.pianoPatch.advantages.learning.p2')}
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              {(t('project.pianoPatch.advantages.learning.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                <li key={idx} className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-600 mt-4 italic">
              {t('project.pianoPatch.advantages.learning.note')}
            </p>
          </div>

          <div className="card bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200">
            <h3 className="text-xl font-semibold text-navy-900 mb-4">{t('project.pianoPatch.advantages.recycling.title')}</h3>
            <p className="text-base text-slate-700 leading-relaxed">
              {t('project.pianoPatch.advantages.recycling.text')}
            </p>
          </div>
        </motion.section>

        {/* SECTION 4 — PRODUCT SPECS */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold text-navy-900">{t('project.pianoPatch.specs.title')}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-amber-600 mr-3 mt-1">•</span>
                <div dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.pianoPatch.specs.material')) }} />
              </div>
              <div className="flex items-start">
                <span className="text-amber-600 mr-3 mt-1">•</span>
                <div dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.pianoPatch.specs.adhesion')) }} />
              </div>
              <div className="flex items-start">
                <span className="text-amber-600 mr-3 mt-1">•</span>
                <div dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.pianoPatch.specs.dimensions')) }} />
              </div>
              <div className="flex items-start">
                <span className="text-amber-600 mr-3 mt-1">•</span>
                <div dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.pianoPatch.specs.colors')) }} />
              </div>
              <div className="flex items-start">
                <span className="text-amber-600 mr-3 mt-1">•</span>
                <div dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.pianoPatch.specs.compatibility')) }} />
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="/images/Pianopatch/Design_Mesures.avif"
                alt={t('project.pianoPatch.specs.imageAlt')}
                className="w-full h-auto"
              />
            </div>
          </div>
        </motion.section>

        {/* SECTION 5 — MICRO-SUCTION EXPLANATION */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card bg-gradient-to-br from-slate-50 to-slate-100 border-2 border-slate-200"
        >
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">{t('project.pianoPatch.microsuction.title')}</h2>
          <p className="text-base text-slate-700 leading-relaxed mb-4">
            {t('project.pianoPatch.microsuction.p1')}
          </p>
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            {(t('project.pianoPatch.microsuction.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
              <div key={idx} className={`flex items-start ${idx === 4 ? 'md:col-span-2' : ''}`}>
                <span className="text-slate-600 mr-2">✓</span>
                <span className="text-sm text-slate-700">{item}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-600 mt-6 italic">
            {t('project.pianoPatch.microsuction.note')}
          </p>
        </motion.section>

        {/* SECTION 6 — PLEDGES & KICKSTARTER PACKS */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold text-navy-900">{t('project.pianoPatch.packs.title')}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Discovery Pack */}
            <div className="card bg-gradient-to-br from-white to-slate-50 border-2 border-slate-200 hover:shadow-xl transition-all">
              <div className="text-2xl font-bold text-navy-900 mb-2">{t('project.pianoPatch.packs.discovery.price')}</div>
              <h3 className="text-lg font-semibold text-navy-900 mb-2">{t('project.pianoPatch.packs.discovery.title')}</h3>
              <p className="text-sm text-slate-600">{t('project.pianoPatch.packs.discovery.description')}</p>
            </div>

            {/* Harmony Pack */}
            <div className="card bg-gradient-to-br from-white to-blue-50 border-2 border-blue-200 hover:shadow-xl transition-all">
              <div className="text-2xl font-bold text-navy-900 mb-2">{t('project.pianoPatch.packs.harmony.price')}</div>
              <h3 className="text-lg font-semibold text-navy-900 mb-2">{t('project.pianoPatch.packs.harmony.title')}</h3>
              <p className="text-sm text-slate-600">{t('project.pianoPatch.packs.harmony.description')}</p>
            </div>

            {/* Soloist Pack */}
            <div className="card bg-gradient-to-br from-white to-amber-50 border-2 border-amber-200 hover:shadow-xl transition-all">
              <div className="text-2xl font-bold text-navy-900 mb-2">{t('project.pianoPatch.packs.soloist.price')}</div>
              <h3 className="text-lg font-semibold text-navy-900 mb-2">{t('project.pianoPatch.packs.soloist.title')}</h3>
              <p className="text-sm text-slate-600">{t('project.pianoPatch.packs.soloist.description')}</p>
            </div>

            {/* Virtuoso Pack */}
            <div className="card bg-gradient-to-br from-white to-purple-50 border-2 border-purple-200 hover:shadow-xl transition-all">
              <div className="text-2xl font-bold text-navy-900 mb-2">{t('project.pianoPatch.packs.virtuoso.price')}</div>
              <h3 className="text-lg font-semibold text-navy-900 mb-2">{t('project.pianoPatch.packs.virtuoso.title')}</h3>
              <p className="text-sm text-slate-600">{t('project.pianoPatch.packs.virtuoso.description')}</p>
            </div>

            {/* Bandmaster Pack */}
            <div className="card bg-gradient-to-br from-white to-green-50 border-2 border-green-200 hover:shadow-xl transition-all">
              <div className="text-2xl font-bold text-navy-900 mb-2">{t('project.pianoPatch.packs.bandmaster.price')}</div>
              <h3 className="text-lg font-semibold text-navy-900 mb-2">{t('project.pianoPatch.packs.bandmaster.title')}</h3>
              <p className="text-sm text-slate-600">{t('project.pianoPatch.packs.bandmaster.description')}</p>
            </div>

            {/* Beethoven Pack */}
            <div className="card bg-gradient-to-br from-white to-red-50 border-2 border-red-200 hover:shadow-xl transition-all">
              <div className="text-2xl font-bold text-navy-900 mb-2">{t('project.pianoPatch.packs.beethoven.price')}</div>
              <h3 className="text-lg font-semibold text-navy-900 mb-2">{t('project.pianoPatch.packs.beethoven.title')}</h3>
              <p className="text-sm text-slate-600">{t('project.pianoPatch.packs.beethoven.description')}</p>
            </div>
          </div>
        </motion.section>

        {/* SECTION 7 — PROTOTYPES & ITERATION TIMELINE */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold text-navy-900">{t('project.pianoPatch.prototyping.title')}</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <span className="text-amber-600 mr-3 mt-1">•</span>
              <span className="text-base text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.pianoPatch.prototyping.v1')) }} />
            </div>
            <div className="flex items-start">
              <span className="text-amber-600 mr-3 mt-1">•</span>
              <span className="text-base text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.pianoPatch.prototyping.v2')) }} />
            </div>
            <div className="flex items-start">
              <span className="text-amber-600 mr-3 mt-1">•</span>
              <span className="text-base text-slate-700" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.pianoPatch.prototyping.final')) }} />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mt-8">
            <div className="rounded-xl overflow-hidden shadow-lg bg-slate-100 aspect-video flex items-center justify-center">
              <img
                src="/images/Pianopatch/Prototypes_Pianopatch.avif"
                alt="Prototypes PianoPatch"
                className="w-full h-full object-contain"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg bg-slate-100 aspect-video flex items-center justify-center">
              <img
                src="/images/Pianopatch/Design_Mesures.avif"
                alt="Design et mesures"
                className="w-full h-full object-contain"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg bg-slate-100 aspect-video flex items-center justify-center">
              <img
                src="/images/Pianopatch/Pianopatch_Sur_Piano_Angle2.avif"
                alt="PianoPatch sur piano angle 2"
                className="w-full h-full object-contain"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
          </div>
          <p className="text-xs text-slate-500 text-center mt-4">
            {t('project.pianoPatch.prototyping.finalNote')}
          </p>
        </motion.section>

        {/* SECTION 8 — TEAM / WHO WE ARE */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card bg-gradient-to-br from-slate-50 to-white border-2 border-slate-200"
        >
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">{t('project.pianoPatch.team.title')}</h2>
          <p className="text-base text-slate-700 leading-relaxed mb-6">
            {t('project.pianoPatch.team.text')}
          </p>
          <div className="w-full rounded-xl overflow-hidden shadow-lg">
            <img
              src="/images/Pianopatch/How-to-get-started.avif"
              alt="Page Kickstarter PianoPatch"
              className="w-full h-auto"
            />
          </div>
        </motion.section>

        {/* SECTION 9 — WHY QUICKSTARTER */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold text-navy-900">{t('project.pianoPatch.quickstarter.title')}</h2>
          <div className="card bg-gradient-to-br from-amber-50 to-yellow-50 border-2 border-amber-200">
            <p className="text-base text-slate-700 leading-relaxed mb-4">
              {t('project.pianoPatch.quickstarter.intro')}
            </p>
            <div className="grid md:grid-cols-2 gap-3 mt-4">
              {(t('project.pianoPatch.quickstarter.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                <div key={idx} className={`flex items-start ${idx === 6 ? 'md:col-span-2' : ''}`}>
                  <span className="text-amber-600 mr-2">✓</span>
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* SECTION 10 — RISKS & CHALLENGES */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold text-navy-900">{t('project.pianoPatch.risks.title')}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.pianoPatch.risks.challenges.title')}</h3>
              <p className="text-sm text-slate-700 mb-3">
                {t('project.pianoPatch.risks.challenges.intro')}
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.pianoPatch.risks.challenges.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">{t('project.pianoPatch.risks.solutions.title')}</h3>
              <p className="text-sm text-slate-700 mb-3">
                {t('project.pianoPatch.risks.solutions.intro')}
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                {(t('project.pianoPatch.risks.solutions.items', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

        {/* SECTION 11 — THE VIDEO */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold text-navy-900">{t('project.pianoPatch.video.title')}</h2>
          <div className="w-full rounded-2xl overflow-hidden shadow-xl bg-black">
            <video
              src="/images/Pianopatch/Video_Presentation_Kickstarter-PP.mp4"
              controls
              className="w-full h-auto"
              poster="/images/Pianopatch/PianoPatch_PhotoPrincipale.avif"
            >
              {t('project.pianoPatch.video.notSupported')}
            </video>
          </div>
        </motion.section>

        {/* SECTION 12 — CONCLUSION */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card bg-gradient-to-br from-navy-900 to-slate-800 text-white"
        >
          <p className="text-lg leading-relaxed text-center">
            {t('project.pianoPatch.conclusion.text')}
          </p>
        </motion.section>
      </div>
    </ProjectLayout>
  )
}
