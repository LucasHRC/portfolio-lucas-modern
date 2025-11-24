import ProjectLayout from '../../components/ProjectLayout'

export default function MyDailyAgent() {
  return (
    <ProjectLayout
      title="MyDailyAgent"
      subtitle="Assistant santé intelligent — Projet personnel"
      tags={['IA', 'React', 'Automatisation', 'Supabase', 'LLM local', 'Mac Mini M4']}
      prevProject={{ id: 'pianopatch', title: 'PianoPatch' }}
      nextProject={{ id: 'immich', title: 'Immich Cloud Photo' }}
    >
      <div className="space-y-12">
        <div className="w-full aspect-[21/9] rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
          <span className="text-6xl">🤖</span>
        </div>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Le défi</h2>
          <p className="text-base text-slate-700 leading-relaxed">
            Créer un assistant santé intelligent modulable qui analyse mes séances de sport via IA, 
            génère des recettes adaptatives selon calories dépensées, et automatise la liste de courses. 
            Le tout avec un serveur IA local (Mac Mini M4) et interface React moderne.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-6">Ma contribution</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Dashboard React</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Interface TypeScript moderne</li>
                <li>• Visualisation données sport temps réel</li>
                <li>• Gestion profil et préférences</li>
                <li>• Responsive design mobile-first</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Analyse IA séances sport</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Intégration LLM local (Ollama Mac Mini M4)</li>
                <li>• Analyse calories, performance, progression</li>
                <li>• Recommandations entraînement personnalisées</li>
                <li>• Structured outputs pour données structurées</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Génération recettes adaptatives</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Recettes selon calories dépensées</li>
                <li>• Préférences alimentaires utilisateur</li>
                <li>• Liste courses IA automatique</li>
                <li>• Suggestions nutritionnelles optimisées</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Infrastructure</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Serveur Mac Mini M4 local</li>
                <li>• Docker Ollama + WebUI</li>
                <li>• Pipeline Supabase (DB, auth)</li>
                <li>• Automatisations n8n</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Stack technique</h2>
          <div className="flex flex-wrap gap-3">
            {['React', 'TypeScript', 'Supabase', 'n8n', 'Ollama', 'Mac Mini M4', 
              'Docker', 'LLM local', 'Whisper GPU', 'TailwindCSS'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Résultats & Impact</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">100%</div>
              <p className="text-sm text-slate-700">IA locale (pas de cloud externe)</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">En cours</div>
              <p className="text-sm text-slate-700">Projet personnel actif</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">Multi</div>
              <p className="text-sm text-slate-700">Modules intégrés (sport, nutrition, courses)</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">M4</div>
              <p className="text-sm text-slate-700">GPU Mac Mini pour inférence rapide</p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-white rounded-xl">
            <p className="text-sm text-slate-700 italic">
              "MyDailyAgent représente mon terrain d'expérimentation idéal pour l'IA locale. 
              J'ai construit une infrastructure complète (serveur Mac Mini M4, Docker, Ollama) et 
              j'explore les agents IA, le prompt engineering avancé et les structured outputs."
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-6">Galerie</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {['Dashboard interface', 'Pipeline IA', 'Serveur Mac Mini'].map((item) => (
              <div key={item} className="aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                <span className="text-4xl">📸</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </ProjectLayout>
  )
}

