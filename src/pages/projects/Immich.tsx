import ProjectLayout from '../../components/ProjectLayout'

export default function Immich() {
  return (
    <ProjectLayout
      title="Immich Cloud Photo"
      subtitle="Serveur cloud photo personnel — Projet self-hosted"
      tags={['Docker', 'Self-hosted', 'Storage', 'Automatisation', 'DevOps', 'macOS']}
      prevProject={{ id: 'mydailyagent', title: 'MyDailyAgent' }}
      nextProject={{ id: 'race-lock', title: 'Race&Lock' }}
    >
      <div className="space-y-12">
        <div className="w-full aspect-[21/9] rounded-2xl overflow-hidden bg-gradient-to-br from-slate-100 to-blue-100 flex items-center justify-center">
          <span className="text-6xl">📷</span>
        </div>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Le défi</h2>
          <p className="text-base text-slate-700 leading-relaxed">
            Créer un serveur cloud photo personnel self-hosted pour remplacer Google Photos. 
            Gérer upload massif (Google Takeout), analyse doublons, organisation intelligente, 
            et accès sécurisé via HTTPS Cloudflare.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-6">Ma contribution</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Infrastructure Docker</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Container Immich sur Mac Mini</li>
                <li>• SSD externe Samsung T5 monté (/Volumes)</li>
                <li>• Volumes persistants Docker</li>
                <li>• LaunchAgent macOS auto-start</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Migration & Organisation</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Upload massif Google Takeout (50+ GB)</li>
                <li>• Analyse doublons (dupeGuru)</li>
                <li>• Organisation dossiers chronologique</li>
                <li>• Tags et albums automatiques</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Accès & Sécurité</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Préparation tunnel Cloudflare</li>
                <li>• Accès HTTPS sécurisé externe</li>
                <li>• Authentification multi-utilisateurs</li>
                <li>• Backup automatisé</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Fonctionnalités avancées</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Reconnaissance faciale IA</li>
                <li>• Recherche sémantique photos</li>
                <li>• Albums partagés famille</li>
                <li>• Timelapses automatiques</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Stack technique</h2>
          <div className="flex flex-wrap gap-3">
            {['Docker', 'Immich', 'SSD Samsung T5', 'LaunchAgent', 'Cloudflare', 
              'macOS Server', 'dupeGuru', 'Backup auto'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Résultats & Impact</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">50+ GB</div>
              <p className="text-sm text-slate-700">Photos migrées et organisées</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">100%</div>
              <p className="text-sm text-slate-700">Self-hosted (contrôle total)</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">24/7</div>
              <p className="text-sm text-slate-700">Serveur actif Mac Mini</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">IA</div>
              <p className="text-sm text-slate-700">Reconnaissance faciale & recherche</p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-white rounded-xl">
            <p className="text-sm text-slate-700 italic">
              "Immich m'a permis d'explorer le self-hosting sérieux : infrastructure Docker, 
              gestion storage, tunnels sécurisés. Un projet qui combine DevOps, IA et expérience 
              utilisateur pour un besoin personnel concret."
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-6">Galerie</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {['Interface Immich', 'Setup SSD', 'Mac Mini serveur'].map((item) => (
              <div key={item} className="aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-slate-100 to-blue-100 flex items-center justify-center">
                <span className="text-4xl">📸</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </ProjectLayout>
  )
}

