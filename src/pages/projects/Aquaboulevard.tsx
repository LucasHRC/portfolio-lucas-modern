import ProjectLayout from '../../components/ProjectLayout'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { markdownToHtml } from '../../utils/markdownToHtml'

export default function Aquaboulevard() {
  const { t } = useTranslation('common')
  return (
    <ProjectLayout
      title={t('project.aquaboulevard.title')}
      subtitle={t('project.aquaboulevard.subtitle')}
      tags={['Sécurité', 'Responsabilité', 'Gestion de crise', 'Formation', 'BNSSA', 'PSE1']}
      prevProject={{ id: 'microsoft-2017', title: 'Microsoft 2017' }}
      nextProject={{ id: 'stmicroelectronics', title: 'STMicroelectronics' }}
    >
      <div className="space-y-16">
        {/* Logo Aquaboulevard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center"
        >
          <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-xl bg-white p-8 flex items-center justify-center">
            <img
              src="/images/Logos/Logo_Aquaboulevard.avif"
              alt={t('project.aquaboulevard.logoAlt')}
              className="w-full h-auto max-h-32 object-contain"
              loading="eager"
            />
          </div>
        </motion.div>

        {/* Intro */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 md:p-12"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.aquaboulevard.context.title')}</h2>
          
          {/* Image passerelle nuit - ambiance calme */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex justify-center"
          >
            <div className="w-full max-w-md rounded-xl overflow-hidden shadow-lg">
              <img
                src="/images/Aquaboulevard/PDV-Passerelle_Nuit.avif"
                alt={t('project.aquaboulevard.context.passerelleAlt')}
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
            <p className="text-xs text-slate-600 mt-2 text-center italic">
              {t('project.aquaboulevard.context.passerelleCaption')}
            </p>
          </motion.div>
          
          <div className="prose max-w-none">
            <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.aquaboulevard.context.p1')) }} />
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.aquaboulevard.context.p2')}
            </p>
            <p className="text-slate-700 leading-relaxed">
              {t('project.aquaboulevard.context.p3')}
            </p>
          </div>
        </motion.section>

        {/* Formations */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.aquaboulevard.formations.title')}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card bg-gradient-to-br from-red-50 to-white">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-red-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">
                  {t('project.aquaboulevard.formations.pse1.badge')}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-navy-900 mb-2">{t('project.aquaboulevard.formations.pse1.title')}</h3>
                  <p className="text-sm text-slate-700 mb-2">
                    {t('project.aquaboulevard.formations.pse1.description')}
                  </p>
                  <p className="text-sm text-slate-600">
                    {t('project.aquaboulevard.formations.pse1.note')}
                  </p>
                </div>
              </div>
            </div>

            <div className="card bg-gradient-to-br from-blue-50 to-white">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-sm">
                  {t('project.aquaboulevard.formations.bnssa.badge')}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-navy-900 mb-2">{t('project.aquaboulevard.formations.bnssa.title')}</h3>
                  <p className="text-sm text-slate-700 mb-2">
                    {t('project.aquaboulevard.formations.bnssa.description')}
                  </p>
                  <p className="text-sm text-slate-600">
                    {t('project.aquaboulevard.formations.bnssa.note')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Missions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-3 text-navy-900 mb-8">{t('project.aquaboulevard.missions.title')}</h2>
          
          {/* Image principale - Point de vue surveillance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex justify-center"
          >
            <div className="w-full max-w-md rounded-xl overflow-hidden shadow-lg">
              <img
                src="/images/Aquaboulevard/Bassin_Principal_PDV-PSE2.avif"
                alt={t('project.aquaboulevard.missions.bassinPrincipalAlt')}
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
            <p className="text-sm text-slate-600 mt-2 text-center italic">
              {t('project.aquaboulevard.missions.bassinPrincipalCaption')}
            </p>
          </motion.div>
          
          <div className="space-y-8">
            {/* Surveillance active */}
            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-4 text-lg">{t('project.aquaboulevard.missions.surveillance.title')}</h3>
              <p className="text-slate-700 mb-4 leading-relaxed">
                {t('project.aquaboulevard.missions.surveillance.p1')}
              </p>
              <p className="text-slate-700 mb-4 leading-relaxed">
                {t('project.aquaboulevard.missions.surveillance.p2')}
              </p>
              <p className="text-slate-700 leading-relaxed">
                {t('project.aquaboulevard.missions.surveillance.p3')}
              </p>
            </div>

            {/* Interventions de secours */}
            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-4 text-lg">{t('project.aquaboulevard.missions.interventions.title')}</h3>
              <p className="text-slate-700 mb-4 leading-relaxed">
                {t('project.aquaboulevard.missions.interventions.p1')}
              </p>
              <p className="text-slate-700 mb-4 leading-relaxed">
                {t('project.aquaboulevard.missions.interventions.p2')}
              </p>
              <p className="text-slate-700 leading-relaxed">
                {t('project.aquaboulevard.missions.interventions.p3')}
              </p>
            </div>

            {/* Prévention */}
            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-4 text-lg">{t('project.aquaboulevard.missions.prevention.title')}</h3>
              <p className="text-slate-700 mb-4 leading-relaxed">
                {t('project.aquaboulevard.missions.prevention.p1')}
              </p>
              
              {/* Image bassin intérieur */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="my-6 flex justify-center"
              >
                <div className="w-full max-w-sm rounded-xl overflow-hidden shadow-lg">
                  <img
                    src="/images/Aquaboulevard/Bassin_Mangrov_Interieur.avif"
                    alt={t('project.aquaboulevard.missions.prevention.bassinInterieurAlt')}
                    className="w-full h-auto"
                    loading="lazy"
                  />
                </div>
                <p className="text-xs text-slate-600 mt-2 text-center italic">
                  {t('project.aquaboulevard.missions.prevention.bassinInterieurCaption')}
                </p>
              </motion.div>
              
              <p className="text-slate-700 mb-4 leading-relaxed">
                {t('project.aquaboulevard.missions.prevention.p2')}
              </p>
              <p className="text-slate-700 leading-relaxed">
                {t('project.aquaboulevard.missions.prevention.p3')}
              </p>
            </div>

            {/* Matériel & procédures */}
            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-4 text-lg">{t('project.aquaboulevard.missions.materiel.title')}</h3>
              <p className="text-slate-700 mb-4 leading-relaxed">
                {t('project.aquaboulevard.missions.materiel.p1')}
              </p>
              <p className="text-slate-700 leading-relaxed">
                {t('project.aquaboulevard.missions.materiel.p2')}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Canicule */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 md:p-12"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.aquaboulevard.canicule.title')}</h2>
          <div className="prose max-w-none">
            <p className="text-slate-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: markdownToHtml(t('project.aquaboulevard.canicule.p1')) }} />
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.aquaboulevard.canicule.p2')}
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.aquaboulevard.canicule.p3')}
            </p>
            <p className="text-slate-700 leading-relaxed">
              {t('project.aquaboulevard.canicule.p4')}
            </p>
          </div>
        </motion.section>

        {/* Compétences */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-3 text-navy-900 mb-8">{t('project.aquaboulevard.competences.title')}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-3">{t('project.aquaboulevard.competences.responsabilite.title')}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {t('project.aquaboulevard.competences.responsabilite.text')}
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-3">{t('project.aquaboulevard.competences.stress.title')}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {t('project.aquaboulevard.competences.stress.text')}
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-3">{t('project.aquaboulevard.competences.rigueur.title')}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {t('project.aquaboulevard.competences.rigueur.text')}
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-3">{t('project.aquaboulevard.competences.equipe.title')}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {t('project.aquaboulevard.competences.equipe.text')}
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-3">{t('project.aquaboulevard.competences.endurance.title')}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {t('project.aquaboulevard.competences.endurance.text')}
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-navy-900 mb-3">{t('project.aquaboulevard.competences.autonomie.title')}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {t('project.aquaboulevard.competences.autonomie.text')}
              </p>
            </div>
          </div>
        </motion.section>

        {/* Ce que cette expérience dit de moi */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-navy-50 to-blue-50 rounded-2xl p-8 md:p-12"
        >
          <h2 className="heading-3 text-navy-900 mb-6">{t('project.aquaboulevard.apprentissages.title')}</h2>
          <div className="prose max-w-none">
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.aquaboulevard.apprentissages.p1')}
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.aquaboulevard.apprentissages.p2')}
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              {t('project.aquaboulevard.apprentissages.p3')}
            </p>
            <p className="text-slate-700 leading-relaxed">
              {t('project.aquaboulevard.apprentissages.p4')}
            </p>
          </div>
        </motion.section>

      </div>
    </ProjectLayout>
  )
}

