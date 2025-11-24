import ProjectLayout from '../../components/ProjectLayout'

export default function PianoPatch() {
  return (
    <ProjectLayout
      title="PianoPatch"
      subtitle="Produit cuir recyclé — Projet Kickstarter"
      tags={['Design produit', 'Eco-conception', 'Kickstarter', 'Maroquinerie', 'Branding']}
      prevProject={{ id: 'innovation-defense', title: '24H Innovation Défense' }}
      nextProject={{ id: 'mydailyagent', title: 'MyDailyAgent' }}
    >
      <div className="space-y-12">
        <div className="w-full aspect-[21/9] rounded-2xl overflow-hidden bg-gradient-to-br from-amber-100 to-yellow-100 flex items-center justify-center">
          <span className="text-6xl">🎹</span>
        </div>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Le défi</h2>
          <p className="text-base text-slate-700 leading-relaxed">
            Créer un produit en cuir upcyclé issu d'instruments et objets recyclés, dans un esprit 
            éco-design. Lancer une campagne Kickstarter complète : design produit, étude de marché, 
            pricing, branding et storytelling.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-6">Ma contribution</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Conception & Design</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Design produit maroquinerie</li>
                <li>• Prototypage cuir recyclé</li>
                <li>• Tests utilisateurs UX</li>
                <li>• Itérations design basées feedback</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Étude de marché</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Analyse concurrence éco-conception</li>
                <li>• Identification cible (musiciens, étudiants)</li>
                <li>• Pricing strategy Kickstarter</li>
                <li>• Positionnement produit premium</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Branding & Marketing</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Identité visuelle complète</li>
                <li>• Storytelling éco-responsable</li>
                <li>• Campagne Kickstarter (vidéo, photos)</li>
                <li>• Communication réseaux sociaux</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Innovation responsable</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• Sourcing cuir recyclé instruments</li>
                <li>• Démarche upcycling complète</li>
                <li>• Analyse cycle de vie produit</li>
                <li>• Engagement environnemental</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Stack technique</h2>
          <div className="flex flex-wrap gap-3">
            {['Design produit', 'Prototypage', 'Kickstarter', 'Branding', 'Marketing', 
              'Étude marché', 'Eco-conception', 'Maroquinerie'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-navy-900 mb-4">Résultats & Impact</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">2024-25</div>
              <p className="text-sm text-slate-700">Projet Kickstarter complet</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">Eco</div>
              <p className="text-sm text-slate-700">Démarche éco-responsable</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">1er</div>
              <p className="text-sm text-slate-700">Expérience design produit + business</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-navy-900 mb-2">Full</div>
              <p className="text-sm text-slate-700">Cycle produit complet</p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-white rounded-xl">
            <p className="text-sm text-slate-700 italic">
              "PianoPatch a été ma première vraie expérience Design Produit + Business Model + Branding. 
              J'ai appris l'intégralité du cycle : conception, étude marché, pricing, campagne et 
              storytelling pour une démarche d'innovation responsable."
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-navy-900 mb-6">Galerie</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {['Prototype cuir', 'Branding visuel', 'Mockups produit'].map((item) => (
              <div key={item} className="aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-amber-100 to-yellow-100 flex items-center justify-center">
                <span className="text-4xl">📸</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </ProjectLayout>
  )
}

