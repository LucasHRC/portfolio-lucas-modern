import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  featured?: boolean
}

export default function Projects() {
  const projects: Project[] = [
    {
      id: 'race-lock',
      title: 'Race&Lock',
      subtitle: 'Co-inventeur',
      description: 'Antivol vélo breveté, pré-série validée, présenté au salon Vélo in Paris. Finaliste Moovjee 2023.',
      tags: ['Hardware', '3D', 'Innovation', 'Brevet'],
      featured: true,
    },
    {
      id: '4hirschauer',
      title: 'Plateforme de réservation',
      subtitle: '4hirschauer',
      description: 'Plateforme SaaS complète de réservation avec pricing dynamique, déployée en production. Utilisée par un business locatif réel.',
      tags: ['Web', 'Automatisation', 'Full-stack', 'Production'],
      featured: true,
    },
    {
      id: 'stmicroelectronics',
      title: 'Stage STMicroelectronics',
      subtitle: 'Malta - Industry 4.0',
      description: 'Solutions IoT pour Industry 4.0, tests en environnement industriel international. Stations recharge connectées.',
      tags: ['IoT', 'Industrie 4.0', 'Hardware'],
    },
    {
      id: 'skyvioo',
      title: 'CRM Skyvioo',
      subtitle: 'Workflow automation',
      description: 'CRM automatisé avec n8n, qualification prospects, emails HTML, en production chez Skyvioo. Gain de 15h/semaine.',
      tags: ['Automatisation', 'CRM', 'No-code'],
    },
    {
      id: 'innovation-defense',
      title: '24H Innovation Défense',
      subtitle: 'Forces Spéciales',
      description: 'Tente modulaire prototypée en 24h pour le Ministère des Armées. Présentation finale devant jury militaire.',
      tags: ['Hardware', 'Prototypage rapide'],
    },
    {
      id: 'pianopatch',
      title: 'PianoPatch',
      subtitle: 'Kickstarter',
      description: 'Produit cuir recyclé, campagne Kickstarter, démarche éco-conception. Expérience complète design produit + business model.',
      tags: ['Design produit', 'Eco-conception'],
    },
    {
      id: 'mydailyagent',
      title: 'MyDailyAgent',
      subtitle: 'Assistant santé intelligent',
      description: 'Dashboard, analyse séances sport IA, génération recettes adaptatives, liste courses automatisée. Serveur IA local.',
      tags: ['IA', 'React', 'Automatisation'],
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="heading-2 text-navy-900 mb-4">Projets</h1>
          <p className="text-xl text-slate-700 max-w-3xl mx-auto">
            De l'idée au prototype fonctionnel — Innovation hardware, software et design
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={item}
              className="relative"
            >
              <Link
                to={`/projects/${project.id}`}
                className={`card group cursor-pointer hover:shadow-xl transition-all duration-300 h-full flex flex-col ${
                  project.featured ? 'ring-2 ring-navy-200' : ''
                }`}
              >
                {/* Placeholder image */}
                <div className="aspect-video rounded-lg overflow-hidden mb-4 bg-gradient-to-br from-navy-100 to-blue-100 flex items-center justify-center">
                  <span className="text-4xl">📸</span>
                </div>

                {/* Project Header */}
                <div className="mb-4 flex-grow">
                  {project.featured && (
                    <span className="inline-block px-3 py-1 bg-navy-100 text-navy-700 rounded-full text-xs font-semibold mb-2">
                      Projet phare
                    </span>
                  )}
                  <h3 className="text-xl font-semibold text-navy-900 mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3">{project.subtitle}</p>
                  <p className="text-sm text-slate-700 leading-relaxed">{project.description}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <span className="text-sm font-medium text-navy-900 group-hover:text-navy-700 transition-colors inline-flex items-center gap-2">
                    Voir le projet complet
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
