import ProjectLayout from '../../components/ProjectLayout'

export default function Skyvioo() {
  return (
    <ProjectLayout
      title="CRM Skyvioo"
      subtitle="Ingénieur Automatisation & CRM — Skyvioo Paris Event Center"
      tags={['Automatisation', 'CRM', 'n8n', 'Workflow', 'HTML/CSS', 'Production']}
      prevProject={{ id: 'stmicroelectronics', title: 'STMicroelectronics IoT' }}
      nextProject={{ id: 'innovation-defense', title: '24H Innovation Défense' }}
    >
      <div className="space-y-12">
        <div className="w-full aspect-[21/9] rounded-2xl overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
          <span className="text-6xl">📊</span>
        </div>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Le défi</h2>
          <p className="text-base text-slate-700 leading-relaxed">
            Automatiser la qualification des prospects et la gestion des apprenants pour Skyvioo 
            (centre de formation drone à La Villette). Créer un CRM complet from scratch avec workflows 
            n8n, emails HTML et intégrations multi-outils.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-6">Ma contribution</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">CRM complet</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Qualification automatique prospects</li>
                <li>• Conversion lead → apprenant</li>
                <li>• Gestion statuts et pipeline</li>
                <li>• Base Airtable optimisée (relations, vues)</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Workflows n8n</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Scénarios automatisés multi-étapes</li>
                <li>• Relances intelligentes temporisées</li>
                <li>• Intégrations API externes (calendrier, paiement)</li>
                <li>• Déclencheurs webhooks événements</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Emails HTML</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Templates professionnels responsive</li>
                <li>• Emails transactionnels (confirmation, rappel)</li>
                <li>• Personnalisation dynamique contenu</li>
                <li>• Tracking ouvertures et clics</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Gestion événements</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Calendrier sessions formation</li>
                <li>• Gestion inscriptions automatique</li>
                <li>• Suivi présences apprenants</li>
                <li>• Facturation intégrée</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Stack technique</h2>
          <div className="flex flex-wrap gap-3">
            {['n8n', 'Airtable', 'Webhooks', 'API REST', 'HTML/CSS', 'JavaScript', 
              'Emails transactionnels', 'Automatisation'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Résultats & Impact</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">15h</div>
              <p className="text-sm text-slate-700">Gain/semaine tâches admin</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">100%</div>
              <p className="text-sm text-slate-700">En production chez Skyvioo</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">Avr-Août</div>
              <p className="text-sm text-slate-700">Stage 2025 (Paris)</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">Multi</div>
              <p className="text-sm text-slate-700">Intégrations outils</p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-white rounded-xl">
            <p className="text-sm text-slate-700 italic">
              "Le CRM Skyvioo m'a permis de maîtriser l'automatisation end-to-end : de la capture 
              formulaire web à la facturation, en passant par la qualification, les relances et 
              la gestion d'événements. Un système complet utilisé en production réelle."
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-6">Galerie</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {['Workflow n8n', 'Email template', 'Dashboard Airtable'].map((item) => (
              <div key={item} className="aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                <span className="text-4xl">📸</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </ProjectLayout>
  )
}

