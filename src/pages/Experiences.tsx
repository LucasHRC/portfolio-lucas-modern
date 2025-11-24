import { motion } from 'framer-motion'

const experiences = [
  {
    title: 'Ingénieur Automatisation & CRM',
    company: 'Skyvioo — Paris Event Center',
    period: 'Avril 2025 — Août 2025',
    location: 'Paris',
    details: [
      'Conception d’un CRM complet pour qualifier les prospects en apprenants',
      'Workflows n8n : conversion, relances, suivis et intégrations multi-outils',
      'Création de templates d’e-mails HTML automatisés',
    ],
    tags: ['Automatisation', 'CRM', 'n8n', 'HTML / CSS'],
  },
  {
    title: 'IoT & Software Developer (Stage R&D — Industry 4.0)',
    company: 'STMicroelectronics',
    period: 'Mai 2023 — Août 2023',
    location: 'Kirkop, Malte',
    details: [
      'Projets mécatroniques et IoT dans l’équipe Industry 4.0',
      'Modélisation 3D et prototypage de solutions pour améliorer l’efficacité des opérateurs en usine',
      'Conception de stations de recharge, tablettes nominatives et montres de suivi',
      'Tests et validations en environnement industriel international',
    ],
    tags: ['IoT', 'Industry 4.0', 'Prototypage', '3D'],
  },
  {
    title: 'Sauveteur Nageur (BNSSA)',
    company: 'Aquaboulevard',
    period: '2020 — 2022',
    location: 'Paris',
    details: [
      'Sécurité et gestion d’urgence sur un site à forte affluence',
      'Travail en équipe, gestion du stress et prise de décision rapide',
    ],
    tags: ['Responsabilité', 'Gestion d’urgence', 'Travail d’équipe'],
  },
  {
    title: 'Stage Marketing & Innovation',
    company: 'Microsoft France',
    period: '2017',
    location: 'France',
    details: [
      'Découverte de l’écosystème tech et des enjeux d’innovation',
      'Participation à des actions marketing et d’animation',
    ],
    tags: ['Innovation', 'Marketing'],
  },
]

export default function Experiences() {
  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="container max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h1 className="heading-2 text-navy-900 mb-4">Expériences professionnelles</h1>
          <p className="text-lg text-slate-700 max-w-3xl mx-auto">
            Un parcours entre R&D, automatisation, innovation et terrain, avec une forte
            orientation produit et impact concret.
          </p>
        </motion.div>

        <div className="relative">
          {/* Ligne verticale */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-slate-200 md:left-1/2" />

          <div className="space-y-10">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0
              return (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={`
                    relative flex gap-4 md:gap-8
                    ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}
                  `}
                >
                  {/* Point sur la timeline */}
                  <div className="relative flex-shrink-0 flex items-start justify-center md:w-1/2">
                    <div
                      className={`
                        mt-1 w-3 h-3 rounded-full border-2 border-white bg-navy-900 shadow
                        absolute left-4 md:left-1/2 md:-translate-x-1/2
                      `}
                    />
                  </div>

                  {/* Carte */}
                  <div className="md:w-1/2">
                    <div className="card">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-2">
                        {exp.period} • {exp.location}
                      </p>
                      <h2 className="text-lg font-semibold text-navy-900 mb-1">
                        {exp.title}
                      </h2>
                      <p className="text-sm font-medium text-slate-700 mb-3">
                        {exp.company}
                      </p>
                      <ul className="space-y-1.5 mb-4">
                        {exp.details.map((d) => (
                          <li key={d} className="text-sm text-slate-700">
                            • {d}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}


