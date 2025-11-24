import ProjectLayout from '../../components/ProjectLayout'
import { motion } from 'framer-motion'

export default function Microsoft2017() {
  return (
    <ProjectLayout
      title="Stage de découverte — Microsoft France"
      subtitle="Ma première immersion dans le monde de l'innovation technologique"
      tags={['Innovation', 'IA', 'Réalité Mixte', 'Découverte professionnelle', '2017']}
      prevProject={{ id: 'mydailyagent', title: 'MyDailyAgent' }}
      nextProject={{ id: 'race-lock', title: 'Race&Lock' }}
    >
      {/* Intro */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="prose max-w-none mb-12"
      >
        <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 mb-8">
          <p className="text-lg text-navy-900 leading-relaxed">
            <strong>2017.</strong> J'avais 14 ans. Ce stage de 3ᵉ chez Microsoft France à Issy-les-Moulineaux 
            a marqué le début de ma fascination pour l'innovation technologique. Une semaine d'immersion 
            au cœur d'une des plus grandes entreprises tech au monde, à une époque où l'on parlait déjà 
            d'intelligence artificielle, de réalité mixte et d'automatisation.
          </p>
          <p className="text-base text-slate-700 mt-4 italic">
            C'est cette expérience qui m'a fait réaliser à quel point la technologie évolue vite, 
            et surtout, à quel point elle peut transformer notre quotidien. Sept ans plus tard, 
            je conçois des systèmes IA, des prototypes hardware et des plateformes d'automatisation — 
            tout ce que j'ai découvert ce jour-là.
          </p>
        </div>
      </motion.div>

      {/* Contexte */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">Le contexte</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-semibold text-navy-900 mb-2">📍 Lieu</h3>
            <p className="text-slate-700 text-sm">
              Microsoft France, 37 Quai du Président Roosevelt, 92130 Issy-les-Moulineaux
            </p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-navy-900 mb-2">📅 Période</h3>
            <p className="text-slate-700 text-sm">
              Janvier 2017 — Stage de découverte professionnelle (1 semaine)
            </p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-navy-900 mb-2">👥 Effectif</h3>
            <p className="text-slate-700 text-sm">
              ~1 700 employés en France, 120 000 dans le monde (2017)
            </p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-navy-900 mb-2">💼 Dirigeant</h3>
            <p className="text-slate-700 text-sm">
              Carlo Purassanta, Président Microsoft France
            </p>
          </div>
        </div>
      </motion.div>

      {/* Ce que j'ai découvert */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">Ce que j'ai découvert</h2>
        <div className="space-y-6">
          <div className="card bg-gradient-to-br from-blue-50 to-white">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                🤖
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-navy-900 mb-2">Intelligence Artificielle (2017)</h3>
                <p className="text-sm text-slate-700 mb-2">
                  Ma première introduction à l'IA. On parlait déjà de réseaux neuronaux, 
                  de neurobiologie computationnelle et de machines capables de "simuler l'intelligence". 
                </p>
                <p className="text-sm text-slate-600 italic">
                  → Aujourd'hui, je déploie des serveurs LLM locaux et conçois des agents IA pour automatiser 
                  des tâches complexes. Cette conférence a planté la première graine.
                </p>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-purple-50 to-white">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                👓
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-navy-900 mb-2">HoloLens & Réalité Mixte</h3>
                <p className="text-sm text-slate-700 mb-2">
                  Découverte du casque HoloLens : réalité augmentée + virtuelle, hologrammes dans le champ 
                  de vision réel, mini-ordinateur surpuissant embarqué. Un outil de travail, pas juste un gadget.
                </p>
                <p className="text-sm text-slate-600 italic">
                  → Cette vision m'a inspiré pour mes projets de rendu 3D et d'interfaces immersives. 
                  Aujourd'hui, je travaille avec Three.js et la visualisation 3D web.
                </p>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-green-50 to-white">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                📊
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-navy-900 mb-2">Power BI & Data Analysis</h3>
                <p className="text-sm text-slate-700 mb-2">
                  Présentation de Power BI : analyse de données, visualisations interactives, 
                  statistiques 3D géolocalisées. L'importance de transformer des données brutes 
                  en insights actionnables.
                </p>
                <p className="text-sm text-slate-600 italic">
                  → Cette logique data-driven influence aujourd'hui mes projets : dashboards React, 
                  pipelines Supabase, analyse de données pour MyDailyAgent.
                </p>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-red-50 to-white">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-red-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                🔐
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-navy-900 mb-2">Cybersécurité & Cyber-criminalité</h3>
                <p className="text-sm text-slate-700 mb-2">
                  Introduction aux enjeux de sécurité : hacking, protection des données, 
                  mots de passe, identifiants. Comprendre les risques pour mieux se protéger.
                </p>
                <p className="text-sm text-slate-600 italic">
                  → Cette sensibilisation précoce m'a rendu vigilant sur la sécurité dans tous 
                  mes projets (authentification, chiffrement, gestion des accès).
                </p>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-yellow-50 to-white">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-yellow-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                💻
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-navy-900 mb-2">Programmation & Développement</h3>
                <p className="text-sm text-slate-700 mb-2">
                  Initiation au code : qu'est-ce qu'un programme ? Comment "dire à une machine ce qu'elle doit faire" ? 
                  Langages impératifs, fonctions, logique algorithmique.
                </p>
                <p className="text-sm text-slate-600 italic">
                  → C'est ici que j'ai compris que le code n'était pas magique, juste de la logique. 
                  Aujourd'hui, je maîtrise TypeScript, Python, SQL et j'automatise des workflows entiers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Format du stage */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">Le déroulement</h2>
        <div className="card bg-slate-50">
          <p className="text-slate-700 mb-4">
            <strong>Format :</strong> 4 conférences par jour (2 le matin, 2 l'après-midi) animées 
            par des experts internes et des intervenants spécialisés.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-semibold text-navy-900 mb-1">Lundi</p>
              <p className="text-slate-600">Visite, état du marché, Power BI</p>
            </div>
            <div>
              <p className="font-semibold text-navy-900 mb-1">Mardi</p>
              <p className="text-slate-600">Intelligence Artificielle, Cybersécurité, Réseaux sociaux, HoloLens</p>
            </div>
            <div>
              <p className="font-semibold text-navy-900 mb-1">Mercredi</p>
              <p className="text-slate-600">Son & Lumière (AV tech), Introduction au code</p>
            </div>
            <div>
              <p className="font-semibold text-navy-900 mb-1">Jeudi</p>
              <p className="text-slate-600">Xbox & gaming, Jeu photo</p>
            </div>
            <div>
              <p className="font-semibold text-navy-900 mb-1">Vendredi</p>
              <p className="text-slate-600">Rencontre avec étudiants, Récapitulatif</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Ce que ça m'a apporté */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">L'impact sur mon parcours</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-600 pl-6 py-2">
            <p className="text-slate-700">
              <strong className="text-navy-900">Une vision précoce de l'innovation.</strong> 
              {' '}Découvrir HoloLens, l'IA et Power BI à 14 ans m'a montré que la technologie 
              n'était pas figée, mais en perpétuelle évolution. Cette semaine m'a donné envie 
              de créer, pas juste de consommer.
            </p>
          </div>

          <div className="border-l-4 border-purple-600 pl-6 py-2">
            <p className="text-slate-700">
              <strong className="text-navy-900">La culture d'entreprise tech.</strong> 
              {' '}Voir des ingénieurs travailler sans horaires fixes, juste avec des objectifs, 
              m'a ouvert les yeux sur les méthodes agiles et la confiance donnée aux équipes. 
              Aujourd'hui, je valorise l'autonomie et la responsabilisation dans mes projets.
            </p>
          </div>

          <div className="border-l-4 border-green-600 pl-6 py-2">
            <p className="text-slate-700">
              <strong className="text-navy-900">L'importance du prototypage rapide.</strong> 
              {' '}Comprendre que chaque produit Microsoft (Xbox, Surface, HoloLens) était le résultat 
              d'itérations, de tests, d'échecs (comme le téléphone Windows Phone) m'a appris 
              que l'innovation passe par l'expérimentation.
            </p>
          </div>

          <div className="border-l-4 border-red-600 pl-6 py-2">
            <p className="text-slate-700">
              <strong className="text-navy-900">Une première vision systémique.</strong> 
              {' '}Découvrir qu'une entreprise comme Microsoft couvrait logiciels, hardware, services cloud, 
              gaming, IA... m'a fait réaliser l'importance de maîtriser plusieurs domaines pour créer 
              des solutions complètes. Aujourd'hui, je combine CAO, IoT, dev web et automatisation.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Chiffres clés */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">Microsoft France en 2017</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center card">
            <div className="text-3xl font-bold text-blue-600 mb-2">1 700</div>
            <div className="text-xs text-slate-600">employés en France</div>
          </div>
          <div className="text-center card">
            <div className="text-3xl font-bold text-blue-600 mb-2">120k</div>
            <div className="text-xs text-slate-600">employés dans le monde</div>
          </div>
          <div className="text-center card">
            <div className="text-3xl font-bold text-blue-600 mb-2">107</div>
            <div className="text-xs text-slate-600">pays d'implantation</div>
          </div>
          <div className="text-center card">
            <div className="text-3xl font-bold text-blue-600 mb-2">573M€</div>
            <div className="text-xs text-slate-600">CA France 2016</div>
          </div>
        </div>
      </motion.div>

      {/* Thématiques explorées */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">Les thématiques explorées</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card hover:shadow-lg transition-shadow">
            <h3 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
              <span className="text-2xl">🎮</span>
              Xbox & Gaming
            </h3>
            <p className="text-sm text-slate-700">
              Évolution de la Xbox (2001 → One S en 2016), stratégie gaming, 
              importance de l'écran TV comme interface premium. Découverte de la Kinect 
              et des interfaces gestuelles.
            </p>
          </div>

          <div className="card hover:shadow-lg transition-shadow">
            <h3 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
              <span className="text-2xl">💡</span>
              Son & Lumière
            </h3>
            <p className="text-sm text-slate-700">
              Métier de projeteur : gestion d'amphithéâtres, réglages son/lumière, 
              streaming live YouTube en temps réel, traduction simultanée 5 langues, 
              optimisation énergétique des présentations.
            </p>
          </div>

          <div className="card hover:shadow-lg transition-shadow">
            <h3 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
              <span className="text-2xl">🌐</span>
              Réseaux sociaux & Web 2.0
            </h3>
            <p className="text-sm text-slate-700">
              Médias sociaux, intelligence collective, collaboration en ligne. 
              Mais aussi sensibilisation aux dangers et à la protection de la vie privée.
            </p>
          </div>

          <div className="card hover:shadow-lg transition-shadow">
            <h3 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
              <span className="text-2xl">📱</span>
              Écosystème Microsoft
            </h3>
            <p className="text-sm text-slate-700">
              Surface, Windows, Office (Word, Excel, PowerPoint), Windows Phone (échec commercial), 
              stratégie multi-device. Comprendre pourquoi certains produits échouent.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Réflexion actuelle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">Avec le recul d'aujourd'hui</h2>
        <div className="card bg-navy-50 border-navy-200">
          <p className="text-slate-700 leading-relaxed mb-4">
            Ce stage était ma première immersion dans le monde professionnel, et surtout, 
            dans un environnement d'innovation technologique de niveau mondial. À l'époque, 
            je ne comprenais pas tout — les réseaux neuronaux, la réalité mixte, les workflows 
            automatisés — mais j'étais fasciné.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            Sept ans plus tard, <strong className="text-navy-900">je réalise que cette semaine 
            a structuré l'intégralité de mon parcours</strong> :
          </p>
          <ul className="space-y-2 text-sm text-slate-700 ml-4">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">→</span>
              <span>L'IA que j'ai découverte en 2017, je la déploie aujourd'hui (LLMs locaux, agents IA)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">→</span>
              <span>La 3D que j'ai vue avec HoloLens, je la pratique avec Three.js et la modélisation CAO</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">→</span>
              <span>L'automatisation dont on parlait, je la construis avec n8n et Supabase</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">→</span>
              <span>Le prototypage rapide, je l'applique sur Race&Lock et mes projets IoT</span>
            </li>
          </ul>
          <p className="text-slate-700 leading-relaxed mt-6 italic">
            Microsoft m'a montré que la technologie pouvait être un outil de transformation. 
            Aujourd'hui, je conçois des solutions concrètes qui transforment des idées en 
            prototypes fonctionnels — exactement ce que j'ai vu à 14 ans.
          </p>
        </div>
      </motion.div>

      {/* Remerciements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="heading-3 text-navy-900 mb-6">Remerciements</h2>
        <div className="card bg-gradient-to-br from-slate-50 to-white">
          <p className="text-sm text-slate-700 leading-relaxed">
            Merci à <strong>Meriam</strong>, responsable du stage, pour son organisation impeccable 
            et sa bienveillance. Merci à <strong>Stéphane Decourtis</strong>, mon tuteur, pour m'avoir 
            accompagné dans cette découverte. Merci à tous les conférenciers et employés Microsoft 
            pour leur accueil et leur passion communicative. Et merci à <strong>Bill Gates et Paul Allen</strong> 
            d'avoir créé cette entreprise qui continue d'inspirer des milliers de jeunes comme moi.
          </p>
        </div>
      </motion.div>

      {/* Galerie photos - placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="heading-3 text-navy-900 mb-6">Souvenirs</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="aspect-video bg-gradient-to-br from-blue-100 to-slate-100 rounded-xl flex items-center justify-center">
            <p className="text-slate-500 text-sm">Photo Microsoft France — Issy-les-Moulineaux</p>
          </div>
          <div className="aspect-video bg-gradient-to-br from-purple-100 to-slate-100 rounded-xl flex items-center justify-center">
            <p className="text-slate-500 text-sm">Photo HoloLens / Démo réalité mixte</p>
          </div>
          <div className="aspect-video bg-gradient-to-br from-green-100 to-slate-100 rounded-xl flex items-center justify-center">
            <p className="text-slate-500 text-sm">Photo groupe stagiaires</p>
          </div>
          <div className="aspect-video bg-gradient-to-br from-yellow-100 to-slate-100 rounded-xl flex items-center justify-center">
            <p className="text-slate-500 text-sm">Photo locaux Microsoft</p>
          </div>
        </div>
        <p className="text-xs text-slate-500 mt-4 text-center italic">
          Tu pourras ajouter tes vraies photos ici plus tard
        </p>
      </motion.div>
    </ProjectLayout>
  )
}

