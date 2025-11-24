import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState } from 'react'

interface PortfolioItem {
  id: string
  title: string
  type: 'PROJECT' | 'EXPERIENCE'
  period: string
  organization: string
  description: string
  achievements: string[]
  tags: string[]
  slug: string
  featured?: boolean
}

export default function Portfolio() {
  const [filter, setFilter] = useState<'ALL' | 'PROJECT' | 'EXPERIENCE'>('ALL')

  const portfolioItems: PortfolioItem[] = [
    {
      id: 'race-lock',
      title: 'Race&Lock',
      type: 'PROJECT',
      period: '2024 — En cours',
      organization: 'Co-inventeur',
      description: 'Antivol vélo breveté. Conception complète, prototypage, tests mécaniques, sourcing, pré-série et industrialisation light.',
      achievements: [
        'Brevet déposé (co-inventeur)',
        'Présenté salon Vélo in Paris',
        'Finaliste Moovjee 2023',
        'Mentionné par Frandroid',
        '50+ unités pré-série produites',
      ],
      tags: ['Hardware', '3D', 'Innovation', 'Brevet'],
      slug: 'race-lock',
      featured: true,
    },
    {
      id: 'skyvioo',
      title: 'CRM Skyvioo',
      type: 'EXPERIENCE',
      period: 'Avr 2025 — Août 2025',
      organization: 'Skyvioo Paris Event Center',
      description: 'Conception CRM complet automatisé pour qualifier prospects et gérer apprenants. Workflows n8n, emails HTML, en production.',
      achievements: [
        'CRM from scratch en production',
        'Gain 15h/semaine tâches admin',
        'Automatisation complète pipeline prospects',
        'Templates emails HTML professionnels',
      ],
      tags: ['Automatisation', 'CRM', 'n8n', 'Production'],
      slug: 'skyvioo',
      featured: true,
    },
    {
      id: 'microsoft-2017',
      title: 'Stage Microsoft France',
      type: 'EXPERIENCE',
      period: 'Janvier 2017',
      organization: 'Microsoft France',
      description: 'Ma première immersion dans l\'innovation tech : IA, HoloLens, réalité mixte, Power BI, cybersécurité. L\'expérience qui a tout déclenché.',
      achievements: [
        'Découverte de l\'IA (2017, avant le boom)',
        'Initiation à la réalité mixte (HoloLens)',
        'Première vision de l\'automatisation',
        'Rencontre avec ingénieurs Microsoft',
      ],
      tags: ['Innovation', 'IA', 'Stage 3ème', 'Découverte'],
      slug: 'microsoft-2017',
    },
    {
      id: '4hirschauer',
      title: 'Plateforme 4hirschauer',
      type: 'PROJECT',
      period: 'Juin 2025 — En cours',
      organization: 'Développeur & Associé',
      description: 'Plateforme SaaS complète de gestion locative avec pricing dynamique, automatisations emails, déployée en production.',
      achievements: [
        'Plateforme en production (business locatif réel)',
        'Pricing dynamique automatisé',
        'Interface client + dashboard propriétaire',
        'Déploiement cloud Hostinger',
      ],
      tags: ['Web', 'SaaS', 'Supabase', 'Full-stack'],
      slug: '4hirschauer',
      featured: true,
    },
    {
      id: 'stmicro',
      title: 'STMicroelectronics - Industry 4.0',
      type: 'EXPERIENCE',
      period: 'Mai 2023 — Août 2023',
      organization: 'STMicroelectronics Malta',
      description: 'Projets IoT et mécatroniques pour Industry 4.0. Stations recharge connectées, tablettes nominatives, tests industriels internationaux.',
      achievements: [
        '3 lignes production équipées',
        'Réduction 30% temps setup',
        'Solutions déployées en usine',
        'Tests environnement international',
      ],
      tags: ['IoT', 'Industrie 4.0', 'Hardware'],
      slug: 'stmicroelectronics',
    },
    {
      id: '24h-defense',
      title: '24H Innovation Défense',
      type: 'PROJECT',
      period: 'Mai 2025',
      organization: 'Ministère des Armées',
      description: 'Prototypage express tente modulaire isolante en 24h pour Forces Spéciales. Modélisation, impression 3D, assemblage, présentation jury.',
      achievements: [
        'Prototype fonctionnel en 24h',
        'Validation jury militaire',
        'Travail sous pression extrême',
        'Cahier des charges défense',
      ],
      tags: ['Hardware', 'Prototypage rapide', 'R&D'],
      slug: 'innovation-defense',
    },
    {
      id: 'pianopatch',
      title: 'PianoPatch',
      type: 'PROJECT',
      period: '2024 — 2025',
      organization: 'Kickstarter',
      description: 'Produit cuir recyclé éco-conçu. Design produit, étude marché, stratégie Kickstarter, branding et campagne complète.',
      achievements: [
        'Campagne Kickstarter lancée',
        'Démarche éco-conception',
        'Cycle produit complet (design → marché)',
        'Expérience business model',
      ],
      tags: ['Design produit', 'Eco-conception', 'Marketing'],
      slug: 'pianopatch',
    },
    {
      id: 'mydailyagent',
      title: 'MyDailyAgent',
      type: 'PROJECT',
      period: '2025 — En cours',
      organization: 'Projet personnel',
      description: 'Assistant santé intelligent : analyse séances sport IA, génération recettes adaptatives, liste courses automatisée. Serveur IA local Mac Mini M4.',
      achievements: [
        'Infrastructure IA locale complète',
        'Dashboard React/TypeScript',
        'Pipeline Supabase + n8n',
        'LLM local (Ollama GPU M4)',
      ],
      tags: ['IA', 'React', 'Automatisation', 'LLM'],
      slug: 'mydailyagent',
    },
    {
      id: 'immich',
      title: 'Immich Cloud Photo',
      type: 'PROJECT',
      period: '2025 — En cours',
      organization: 'Projet personnel',
      description: 'Serveur cloud photo self-hosted Docker. Upload massif, analyse doublons, organisation intelligente, accès HTTPS Cloudflare.',
      achievements: [
        '50+ GB photos migrées',
        'Serveur Docker 24/7 Mac Mini',
        'Self-hosted (contrôle total)',
        'IA reconnaissance faciale',
      ],
      tags: ['Docker', 'Self-hosted', 'DevOps'],
      slug: 'immich',
    },
  ]

  const filteredItems = portfolioItems.filter(item => 
    filter === 'ALL' || item.type === filter
  )

  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="container max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="heading-2 text-navy-900 mb-4">Portfolio complet</h1>
          <p className="text-xl text-slate-700 max-w-3xl mx-auto mb-8">
            Projets personnels et expériences professionnelles — Innovation hardware, 
            software, IA et automatisation
          </p>

          {/* Filtres */}
          <div className="flex justify-center gap-3">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                filter === 'ALL'
                  ? 'bg-navy-900 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-navy-900'
              }`}
            >
              Tout voir ({portfolioItems.length})
            </button>
            <button
              onClick={() => setFilter('PROJECT')}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                filter === 'PROJECT'
                  ? 'bg-navy-900 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-navy-900'
              }`}
            >
              Projets ({portfolioItems.filter(i => i.type === 'PROJECT').length})
            </button>
            <button
              onClick={() => setFilter('EXPERIENCE')}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                filter === 'EXPERIENCE'
                  ? 'bg-navy-900 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-navy-900'
              }`}
            >
              Expériences ({portfolioItems.filter(i => i.type === 'EXPERIENCE').length})
            </button>
          </div>
        </motion.div>

        {/* Liste des items */}
        <div className="space-y-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`card hover:shadow-xl transition-all group ${
                item.featured ? 'ring-2 ring-navy-200' : ''
              }`}
            >
              <div className="grid md:grid-cols-3 gap-6">
                {/* Colonne gauche : Info basiques */}
                <div className="md:col-span-1">
                  {item.featured && (
                    <span className="inline-block px-3 py-1 bg-navy-100 text-navy-700 rounded-full text-xs font-semibold mb-3">
                      Projet phare
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-navy-900 mb-2">{item.title}</h3>
                  <p className="text-sm font-medium text-slate-600 mb-2">{item.organization}</p>
                  <p className="text-xs text-slate-500 mb-4">{item.period}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      item.type === 'PROJECT'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {item.type === 'PROJECT' ? 'Projet personnel' : 'Expérience pro'}
                  </span>
                </div>

                {/* Colonne milieu : Description + achievements */}
                <div className="md:col-span-2">
                  <p className="text-base text-slate-700 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-navy-900 mb-3">Réalisations clés :</h4>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {item.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm text-slate-700">
                          ✓ {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/projects/${item.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 text-white rounded-lg font-medium hover:bg-navy-800 transition-colors group-hover:shadow-lg"
                  >
                    Voir le projet complet
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

