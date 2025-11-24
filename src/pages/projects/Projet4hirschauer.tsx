import ProjectLayout from '../../components/ProjectLayout'

export default function Projet4hirschauer() {
  return (
    <ProjectLayout
      title="Plateforme 4hirschauer"
      subtitle="Plateforme SaaS de réservation — Développeur & Associé"
      tags={['Web', 'Automatisation', 'Full-stack', 'Supabase', 'n8n', 'Production']}
      prevProject={{ id: 'race-lock', title: 'Race&Lock' }}
      nextProject={{ id: 'stmicroelectronics', title: 'STMicroelectronics IoT' }}
    >
      <div className="space-y-12">
        {/* Hero Image */}
        <div className="w-full aspect-[21/9] rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
          <span className="text-6xl">🏠</span>
        </div>

        {/* Le défi */}
        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Le défi</h2>
          <p className="text-base text-slate-700 leading-relaxed">
            Développer une plateforme SaaS complète de gestion locative avec pricing dynamique, 
            système de réservations en temps réel, automatisations email, et déploiement cloud. 
            Le tout utilisé par un business locatif réel (locations Babord/Tribord).
          </p>
        </section>

        {/* Ma contribution */}
        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-6">Ma contribution</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Architecture Backend</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Base de données Supabase (DB, auth, policies)</li>
                <li>• API REST sécurisée</li>
                <li>• Gestion disponibilités dynamiques</li>
                <li>• Système de réservations avec conflits</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Automatisations n8n</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Pricing dynamique (saisons, durée, événements)</li>
                <li>• Envoi emails transactionnels</li>
                <li>• Flux automatisés (confirmation, rappels)</li>
                <li>• Webhooks intégrations externes</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Interface Client</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Design HTML/TailwindCSS responsive</li>
                <li>• Calendrier interactif réservations</li>
                <li>• Dashboard propriétaire</li>
                <li>• UX optimisée conversion</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Déploiement & Ops</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Hébergement Hostinger cloud</li>
                <li>• Sous-domaine sécurisé Cloudflare</li>
                <li>• Maintenance via Docker</li>
                <li>• Monitoring et logs</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Stack technique */}
        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Stack technique</h2>
          <div className="flex flex-wrap gap-3">
            {['Supabase', 'n8n', 'HTML/CSS', 'TailwindCSS', 'JavaScript', 'Hostinger', 
              'Docker', 'Cloudflare', 'Webhooks', 'API REST'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Résultats */}
        <section className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Résultats & Impact</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">100%</div>
              <p className="text-sm text-slate-700">En production (business réel)</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">2</div>
              <p className="text-sm text-slate-700">Locations gérées (Babord/Tribord)</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">24/7</div>
              <p className="text-sm text-slate-700">Disponibilité système</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">Auto</div>
              <p className="text-sm text-slate-700">Emails & pricing dynamique</p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-white rounded-xl">
            <p className="text-sm text-slate-700 italic">
              "4hirschauer est mon bac à sable parfait pour intégrer IA, automatisation et optimisation business. 
              Une vraie plateforme SaaS utilisée en production, servant de support d'expérimentation pour mes 
              projets d'automatisation et d'intelligence artificielle."
            </p>
          </div>
        </section>

        {/* Galerie */}
        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-6">Galerie</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {['Interface réservation', 'Dashboard n8n', 'Emails automatisés'].map((item) => (
              <div
                key={item}
                className="aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center"
              >
                <span className="text-4xl">📸</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </ProjectLayout>
  )
}

