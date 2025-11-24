import ProjectLayout from '../../components/ProjectLayout'

export default function InnovationDefense() {
  return (
    <ProjectLayout
      title="24H Innovation Défense"
      subtitle="Prototypage rapide — Ministère des Armées & Forces Spéciales"
      tags={['Hardware', 'Prototypage rapide', 'CAO', 'Impression 3D', 'R&D']}
      prevProject={{ id: 'skyvioo', title: 'CRM Skyvioo' }}
      nextProject={{ id: 'pianopatch', title: 'PianoPatch' }}
    >
      <div className="space-y-12">
        <div className="w-full aspect-[21/9] rounded-2xl overflow-hidden bg-gradient-to-br from-red-100 to-orange-100 flex items-center justify-center">
          <span className="text-6xl">⛺</span>
        </div>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Le défi</h2>
          <p className="text-base text-slate-700 leading-relaxed">
            Prototyper en 24 heures une tente modulaire isolante et transportable pour les Forces 
            Spéciales. Challenge extrême avec cahier des charges militaire strict et présentation 
            finale devant jury à Bayonne.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-6">Ma contribution</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Conception express</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Cahier des charges avec Forces Spéciales</li>
                <li>• Modélisation 3D rapide (contraintes temps)</li>
                <li>• Choix matériaux isolants légers</li>
                <li>• Système modulaire pliable</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Fabrication 24h</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Impression 3D pièces structurelles</li>
                <li>• Assemblage prototypes</li>
                <li>• Tests déploiement rapide</li>
                <li>• Itérations temps réel</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Présentation</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Pitch devant jury militaire</li>
                <li>• Démonstration prototype fonctionnel</li>
                <li>• Défense choix techniques</li>
                <li>• Q&A contraintes terrain</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Compétences développées</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Travail sous pression extrême</li>
                <li>• Priorisation rapide décisions</li>
                <li>• Prototypage efficace temps contraint</li>
                <li>• Communication technique précise</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Stack technique</h2>
          <div className="flex flex-wrap gap-3">
            {['CAO rapide', 'Impression 3D FDM', 'Assemblage', 'Modélisation', 
              'Matériaux composites', 'Prototypage express'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Résultats & Impact</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">24h</div>
              <p className="text-sm text-slate-700">Concept → Prototype fonctionnel</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">Mai 2025</div>
              <p className="text-sm text-slate-700">Challenge Bayonne</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">✓</div>
              <p className="text-sm text-slate-700">Prototype validé jury</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">DefTech</div>
              <p className="text-sm text-slate-700">Secteur défense & innovation</p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-white rounded-xl">
            <p className="text-sm text-slate-700 italic">
              "Les 24H Innovation Défense ont été un test ultime de mes capacités de prototypage rapide. 
              Concevoir un prototype viable en 24h sous pression militaire m'a appris l'efficacité 
              et la rigueur absolues."
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-6">Galerie</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {['Tente montée', 'CAD model', 'Présentation jury'].map((item) => (
              <div key={item} className="aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-red-100 to-orange-100 flex items-center justify-center">
                <span className="text-4xl">📸</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </ProjectLayout>
  )
}

