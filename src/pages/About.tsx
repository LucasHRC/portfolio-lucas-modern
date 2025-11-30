import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ThreeAvatar from '../components/ThreeAvatar'
import Chatbot from '../components/Chatbot'

export default function About() {
  const { t } = useTranslation('common')

  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="container">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="heading-2 text-navy-900 mb-6">
            {t('about.hero.title')}
          </h1>
          <p className="text-xl text-slate-700 max-w-3xl mx-auto leading-relaxed">
            {t('about.hero.intro')}
          </p>
        </motion.div>

        {/* Avatar 3D + Chatbot */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8 mb-8 lg:mb-12">
          {/* Avatar 3D - centré sur mobile, à gauche sur desktop */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[50vh] sm:h-[60vh] lg:aspect-[3/4] lg:col-span-1 lg:-ml-4 mx-auto lg:mx-0 max-w-sm lg:max-w-none"
          >
            <ThreeAvatar />
          </motion.div>

          {/* Chatbot - pleine largeur sur mobile, 2/3 sur desktop */}
          <div className="lg:col-span-2 flex items-start pt-0 lg:pt-[calc(33vw*1.33*0.05)]">
            <Chatbot />
          </div>
        </div>

        {/* Who I am - Section pleine largeur en dessous */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="heading-3 text-navy-900 text-center">
              {t('about.who.title')}
            </h2>

            <p className="text-lg text-slate-700 leading-relaxed text-center">
              {t('about.who.p1')}
            </p>

            <p className="text-slate-700 leading-relaxed text-center">
              {t('about.who.p2')}
            </p>

            <p className="text-slate-700 leading-relaxed text-center">
              {t('about.who.p3')}
            </p>

            <div className="flex gap-4 pt-4 justify-center">
              <Link to="/portfolio" className="btn-primary">
                {t('about.who.ctaPortfolio')}
              </Link>
              <Link to="/contact" className="btn-secondary">
                {t('about.who.ctaContact')}
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Timeline multi-colonnes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="heading-3 text-navy-900 text-center mb-12">
            {t('about.timeline.title')}
          </h2>
          
          {/* Structure de données pour les 3 timelines */}
          {(() => {
            const sportTimeline = [
              { year: '2006-2008', title: 'Multisport', phrase: 'Ping-pong, judo, tennis' },
              { year: '2007-2008', title: 'Début natation', phrase: '1-2 ans avant CP' },
              { year: '2008-2009', title: 'Natation compétitive', phrase: 'Première compétition, quadruple podium (3ème crawl/papillon/dos, 2ème brasse)' },
              { year: '2009', title: 'Début triathlon', phrase: 'Après CP' },
              { year: '2009-2017', title: 'Pratique triathlon', phrase: 'À plein temps au collège' },
              { year: '2017', title: 'Championnat de France UNSS', phrase: 'Top 5' },
              { year: '2017', title: 'Section sportive lycée', phrase: 'Lycée Michelet' },
              { year: '2020-2021', title: 'PSE1', phrase: 'Terminale' },
              { year: '2020-2021', title: 'BNSSA', phrase: 'Terminale, première à Aquaboulevard' },
              { year: '2020-2022', title: 'Aquaboulevard', phrase: 'Sauveteur aquatique' },
              { year: '2021-2025', title: 'Pratiques de maintien', phrase: 'Salle de sport, course à pied' },
            ]

            const professionnelTimeline = [
              { year: '2014-2018', title: 'Collège Michelet', phrase: 'Parcours scolaire' },
              { year: '2016-2017', title: 'Stage Microsoft France', phrase: '3ème — Découverte IA et innovation' },
              { year: '2018-2021', title: 'Lycée Michelet', phrase: 'Parcours scolaire' },
              { year: '2021', title: 'Entrée ESILV', phrase: 'Ingénieur généraliste' },
              { year: '2023', title: 'Stage STMicroelectronics', phrase: '2ème année — Malte' },
              { year: '2025', title: 'Skyvioo CRM', phrase: '4ème année — Stage automatisation Avr-Août' },
              { year: '2025', title: 'IFT MSc Creative Technologies', phrase: '4ème année — Spécialisation' },
            ]

            const projetsTimeline = [
              { year: '2009-2025', title: 'Triathlon', phrase: 'Parcours sportif complet', slug: 'triathlon' },
              { year: '2017', title: 'Stage Microsoft France', phrase: 'Découverte IA et innovation', slug: 'microsoft-2017' },
              { year: '2020-2022', title: 'Aquaboulevard', phrase: 'Sauveteur BNSSA', slug: 'aquaboulevard' },
              { year: '2023', title: 'STMicroelectronics', phrase: 'Projets IoT Industry 4.0', slug: 'stmicroelectronics' },
              { year: '2024', title: 'Race&Lock', phrase: 'Antivol vélo breveté', slug: 'race-lock' },
              { year: '2024-2025', title: 'PianoPatch', phrase: 'Produit éco-conçu Kickstarter', slug: 'pianopatch' },
              { year: '2025', title: '24H Innovation Défense', phrase: 'Prototypage express', slug: 'innovation-defense' },
              { year: '2025', title: 'Skyvioo CRM', phrase: 'CRM automatisé formation drone', slug: 'skyvioo' },
              { year: '2025', title: '4hirschauer', phrase: 'SaaS gestion locative', slug: '4hirschauer' },
            ]

            // Trouver toutes les années uniques pour l'alignement
            return (
              <div className="max-w-7xl mx-auto">
                <div className="relative rounded-3xl bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl p-6 md:p-10">
                  {/* Grid 3 colonnes sur desktop, 1 colonne sur mobile */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
                  {/* Colonne Sport */}
                  <div className="relative">
                    <div className="sticky top-32 mb-6">
                      <h3 className="text-lg font-bold text-navy-900 mb-2 text-center md:text-left">
                        {t('about.timeline.sport')}
                      </h3>
                      <div className="h-1 w-16 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto md:mx-0 rounded-full" />
                    </div>
                    <div className="relative">
                      {/* Ligne verticale */}
                      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-blue-400 to-blue-200" />
                      
                      <div className="space-y-6 pl-8">
                        {sportTimeline.map((item, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative"
                          >
                            <div className="absolute -left-10 w-3 h-3 rounded-full bg-blue-600 border-4 border-white shadow-md" />
                            <div className="text-sm font-bold text-blue-600 mb-1">{item.year}</div>
                            <div className="font-semibold text-navy-900 mb-1">{item.title}</div>
                            <div className="text-sm text-slate-600">{item.phrase}</div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Colonne Professionnel */}
                  <div className="relative">
                    <div className="sticky top-32 mb-6">
                      <h3 className="text-lg font-bold text-navy-900 mb-2 text-center md:text-left">
                        {t('about.timeline.professional')}
                      </h3>
                      <div className="h-1 w-16 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto md:mx-0 rounded-full" />
                    </div>
                    <div className="relative">
                      {/* Ligne verticale */}
                      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-200 via-purple-400 to-purple-200" />
                      
                      <div className="space-y-6 pl-8">
                        {professionnelTimeline.map((item, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative"
                          >
                            <div className="absolute -left-10 w-3 h-3 rounded-full bg-purple-600 border-4 border-white shadow-md" />
                            <div className="text-sm font-bold text-purple-600 mb-1">{item.year}</div>
                            <div className="font-semibold text-navy-900 mb-1">{item.title}</div>
                            <div className="text-sm text-slate-600">{item.phrase}</div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Colonne Projets */}
                  <div className="relative">
                    <div className="sticky top-32 mb-6">
                      <h3 className="text-lg font-bold text-navy-900 mb-2 text-center md:text-left">
                        Projets
                      </h3>
                      <div className="h-1 w-16 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto md:mx-0 rounded-full" />
                    </div>
                    <div className="relative">
                      {/* Ligne verticale */}
                      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-200 via-green-400 to-green-200" />
                      
                      <div className="space-y-6 pl-8">
                        {projetsTimeline.map((item, index) => (
                          <Link
                            key={index}
                            to={`/projects/${item.slug}`}
                            className="block"
                          >
                            <motion.div
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: index * 0.1 }}
                              className="relative cursor-pointer hover:bg-green-50 rounded-lg p-2 -ml-2 transition-colors group"
                            >
                              <div className="absolute -left-10 w-3 h-3 rounded-full bg-green-600 border-4 border-white shadow-md group-hover:bg-green-700 transition-colors" />
                              <div className="text-sm font-bold text-green-600 mb-1 group-hover:text-green-700">{item.year}</div>
                              <div className="font-semibold text-navy-900 mb-1 group-hover:text-green-700 transition-colors">{item.title}</div>
                              <div className="text-sm text-slate-600 group-hover:text-slate-700">{item.phrase}</div>
                            </motion.div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                  </div>
                </div>
              </div>
            )
          })()}
        </motion.div>

        {/* Compétences principales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="heading-3 text-navy-900 text-center mb-12">
            {t('about.skills.title')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                key: 'hardware3d',
                icon: '',
                color: 'from-blue-50 to-cyan-50',
              },
              {
                key: 'softwareAuto',
                icon: '',
                color: 'from-purple-50 to-pink-50',
              },
              {
                key: 'aiMl',
                icon: '',
                color: 'from-green-50 to-emerald-50',
              },
              {
                key: 'softskills',
                icon: '',
                color: 'from-orange-50 to-amber-50',
              },
            ].map((skill, index) => (
              <motion.div
                key={skill.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`card bg-gradient-to-br ${skill.color} hover:shadow-lg transition-all duration-300`}
              >
                {skill.icon && <div className="text-4xl mb-4">{skill.icon}</div>}
                <h3 className="text-lg font-semibold text-navy-900 mb-3">
                  {t(`about.skills.${skill.key}.title`)}
                </h3>
                <ul className="space-y-1.5">
                  {(t(`about.skills.${skill.key}.items`, {
                    returnObjects: true,
                  }) as string[]).map((item, i) => (
                    <li key={i} className="text-sm text-slate-700">
                      • {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-3xl p-12 text-center text-white"
        >
          <h2 className="heading-3 mb-4">
            {t('about.ctaSection.title')}
          </h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            {t('about.ctaSection.text')}
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/portfolio"
              className="bg-white text-navy-900 px-8 py-3 rounded-lg font-medium hover:bg-slate-100 transition-colors"
            >
              {t('about.ctaSection.ctaPortfolio')}
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              {t('about.ctaSection.ctaContact')}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
