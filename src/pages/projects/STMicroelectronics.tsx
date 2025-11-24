import ProjectLayout from '../../components/ProjectLayout'
import { motion } from 'framer-motion'

export default function STMicroelectronics() {
  return (
    <ProjectLayout
      title="STMicroelectronics Malta"
      subtitle="Stage IoT & Software Development — Industry 4.0 (Mai-Août 2023)"
      tags={['IoT', 'Industry 4.0', 'C#', 'Autodesk Inventor', 'Mécatronique', 'R&D']}
      prevProject={{ id: '4hirschauer', title: 'Plateforme 4hirschauer' }}
      nextProject={{ id: 'skyvioo', title: 'CRM Skyvioo' }}
    >
      <div className="space-y-16">
        {/* Image du site - taille réduite */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center"
        >
          <div className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/images/STM/Site_ST_Exterieur.png"
              alt="STMicroelectronics site de Kirkop, Malta"
              className="w-full h-auto"
              loading="eager"
            />
          </div>
        </motion.div>

        {/* Contexte entreprise */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 md:p-12"
        >
          <h2 className="heading-3 text-navy-900 mb-6">STMicroelectronics — Leader mondial des semi-conducteurs</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-slate-700 leading-relaxed mb-4">
                <strong className="text-navy-900">STMicroelectronics</strong>, entreprise du CAC40, est un leader mondial 
                dans la fabrication de semi-conducteurs et de solutions technologiques avancées. Fondée en 1987, 
                elle compte plus de <strong className="text-navy-900">46 000 employés</strong> répartis dans plus de 
                35 pays.
              </p>
              <p className="text-slate-700 leading-relaxed">
                J'ai effectué mon stage dans <strong className="text-navy-900">l'une des plus grosses usines de production</strong>, 
                basée à <strong className="text-navy-900">Kirkop, Malte</strong>, au sein de l'équipe{' '}
                <strong className="text-navy-900">IE4.0 IoT and Software Development</strong>.
              </p>
            </div>
            <div className="space-y-3">
              <div className="card">
                <h3 className="font-semibold text-navy-900 mb-2">Chiffres clés</h3>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• <strong>CA 2020</strong> : 10,22 milliards $</li>
                  <li>• <strong>R&D</strong> : 1,53 milliard $ (2020)</li>
                  <li>• <strong>40+</strong> usines et centres de recherche</li>
                  <li>• <strong>Siège</strong> : Genève, Suisse</li>
                </ul>
              </div>
              <div className="card">
                <h3 className="font-semibold text-navy-900 mb-2">Secteurs d'activité</h3>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>• Solutions automobiles</li>
                  <li>• Solutions industrielles & puissance</li>
                  <li>• Électronique grand public</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Contexte du stage */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">Contexte de mon stage</h2>
          <div className="card">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">Mai-Août 2023</div>
                <div className="text-sm text-slate-700 font-semibold">Durée du stage</div>
                <div className="text-xs text-slate-600 mt-1">3 mois</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">Kirkop, Malta</div>
                <div className="text-sm text-slate-700 font-semibold">Localisation</div>
                <div className="text-xs text-slate-600 mt-1">Environnement 100% anglophone</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">IE4.0</div>
                <div className="text-sm text-slate-700 font-semibold">Équipe</div>
                <div className="text-xs text-slate-600 mt-1">IoT and Software Development</div>
              </div>
            </div>
            <p className="text-sm text-slate-700 mt-6">
              <strong className="text-navy-900">Objectif de l'équipe :</strong> Innover et développer des prototypes 
              d'objets connectés pour améliorer la vie quotidienne des opérateurs dans l'usine. Participer activement 
              à des projets novateurs dans le domaine de l'IoT et de l'Industry 4.0.
            </p>
          </div>
        </motion.section>

        {/* Les 5 missions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">Mes 5 missions principales</h2>
          
          {/* Mission 1 : Montre connectée */}
          <div className="card mb-6 bg-gradient-to-br from-green-50 to-white">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-navy-900 mb-3">
                  Développement d'une montre connectée pour les opérateurs
                </h3>
                <p className="text-sm text-slate-700 mb-3">
                  Conception et développement d'une <strong className="text-navy-900">montre intelligente</strong> destinée 
                  à chaque opérateur de l'usine, fournissant des fonctionnalités pratiques pour améliorer leur efficacité 
                  et leur confort au quotidien.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">Fonctionnalités clés</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• <strong>Traceur GPS</strong> pour se repérer dans l'usine</li>
                      <li>• Accès aux <strong>informations en temps réel</strong></li>
                      <li>• Réception de <strong>tâches spécifiques</strong></li>
                      <li>• <strong>Connectivité réseau sécurisé</strong> de l'entreprise</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">Impact</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• Communication fluide avec les collègues</li>
                      <li>• Guidage précis dans les activités</li>
                      <li>• Optimisation du temps de travail</li>
                      <li>• Amélioration de la sécurité</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission 2 : Robot Marius */}
          <div className="card mb-6 bg-gradient-to-br from-blue-50 to-white">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-navy-900 mb-3">
                  Projet du robot Marius — Bras autonome
                </h3>
                <p className="text-sm text-slate-700 mb-3">
                  <strong className="text-navy-900">Projet phare de l'année :</strong> développement d'un{' '}
                  <strong className="text-navy-900">bras robotique autonome</strong> conçu pour assister les opérateurs 
                  dans leurs tâches. L'objectif ambitieux était de rendre ce robot entièrement indépendant pour fournir 
                  une assistance optimale.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">Ma contribution</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• Exploration et apprentissage <strong>Autodesk Inventor Pro</strong></li>
                      <li>• Conception de <strong>nouveaux chariots</strong> pour microcomposants</li>
                      <li>• Design de <strong>boîtiers scanners QR code</strong></li>
                      <li>• Modélisation 3D de prototypes fonctionnels</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">Compétences développées</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• Modélisation 3D avancée</li>
                      <li>• Conception mécatronique</li>
                      <li>• Prototypage industriel</li>
                      <li>• Travail sur système autonome</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission 3 : Programmation C# */}
          <div className="card mb-6 bg-gradient-to-br from-purple-50 to-white">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-navy-900 mb-3">
                  Programmation avancée avec C# et MySQL
                </h3>
                <p className="text-sm text-slate-700 mb-3">
                  Développement d'un système complet d'<strong className="text-navy-900">automatisation d'un cabinet 
                  de recharge de tablettes</strong> destinées aux opérateurs. Programmation manuelle de chaque aspect 
                  du système avec <strong className="text-navy-900">C# interconnecté à une base de données MySQL</strong>.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">Système développé</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• <strong>Casiers automatiques nominatifs</strong></li>
                      <li>• Ouverture réservée aux utilisateurs autorisés</li>
                      <li>• Base de données MySQL pour gestion des accès</li>
                      <li>• Interface C# pour contrôle système</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">Apprentissages</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• Programmation C# avancée</li>
                      <li>• Gestion de bases de données MySQL</li>
                      <li>• Gestion de projet complexe</li>
                      <li>• Mise en pratique études prépa intégrée</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission 4 : Autodesk Inventor Pro */}
          <div className="card mb-6 bg-gradient-to-br from-orange-50 to-white">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-orange-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                4
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-navy-900 mb-3">
                  Conceptions innovantes avec Autodesk Inventor Pro
                </h3>
                <p className="text-sm text-slate-700 mb-3">
                  Maîtrise approfondie d'<strong className="text-navy-900">Autodesk Inventor Pro</strong>, logiciel 
                  de modélisation 3D avancé, pour concevoir divers équipements industriels destinés à améliorer 
                  les processus de production.
                </p>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">Chariots pour microcomposants</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• Modélisation 3D détaillée</li>
                      <li>• Prise en compte spécifications techniques</li>
                      <li>• Fonctionnalités ergonomiques</li>
                      <li>• Robustesse et sécurité du système</li>
                      <li>• Tests de différentes configurations</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">Boîtiers scanners QR code</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• Traçabilité produits optimisée</li>
                      <li>• Résistance aux chocs</li>
                      <li>• Facilité d'accès aux scanners</li>
                      <li>• Compatibilité avec autres équipements</li>
                      <li>• Amélioration continue basée sur tests</li>
                    </ul>
                  </div>
                </div>
                <p className="text-xs text-slate-600 italic">
                  La visualisation 3D m'a permis d'apporter des améliorations continues et d'optimiser 
                  la fonctionnalité de chaque conception.
                </p>
              </div>
            </div>
          </div>

          {/* Mission 5 : Confidentialité */}
          <div className="card bg-gradient-to-br from-red-50 to-white">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-red-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                5
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-navy-900 mb-3">
                  Sensibilisation à la confidentialité des documents
                </h3>
                <p className="text-sm text-slate-700 mb-3">
                  Prise de conscience cruciale de la <strong className="text-navy-900">sécurité des informations sensibles</strong> 
                  {' '}au sein d'une entreprise du CAC40. Apprentissage de la gestion rigoureuse des e-mails et de la 
                  classification appropriée des documents confidentiels.
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">Gestion e-mails</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• Protocoles de sécurité stricts</li>
                      <li>• Identification e-mails sensibles</li>
                      <li>• Chiffrement et accès restreint</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">Classification</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• Tri par niveau de sensibilité</li>
                      <li>• Systèmes de classification</li>
                      <li>• Accès aux personnes autorisées</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 text-sm mb-2">Formations</h4>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• Meilleures pratiques sécurité</li>
                      <li>• Outils et technologies avancées</li>
                      <li>• Protection maximale données</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Défi anglophone */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-navy-50 to-blue-50 rounded-2xl p-8 md:p-12"
        >
          <h2 className="heading-3 text-navy-900 mb-6">Le défi de l'environnement anglophone</h2>
          <div className="space-y-4 text-slate-700 leading-relaxed">
            <p>
              Travailler au sein de l'équipe IE4.0 IoT and Software Development m'a confronté à un défi majeur : 
              évoluer dans un <strong className="text-navy-900">environnement de travail entièrement anglophone</strong>. 
              Les réunions, les discussions avec les collègues, les échanges par e-mail, tout se déroulait exclusivement en anglais.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="card bg-white">
                <h3 className="font-semibold text-navy-900 mb-3">Progression linguistique</h3>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• <strong>Immersion totale</strong> dès les premiers jours</li>
                  <li>• Acquisition de <strong>termes techniques</strong> en IoT et développement</li>
                  <li>• <strong>Fluidité</strong> en réunions et présentations</li>
                  <li>• <strong>Pensée directe en anglais</strong></li>
                </ul>
              </div>
              <div className="card bg-white">
                <h3 className="font-semibold text-navy-900 mb-3">Ouverture internationale</h3>
                <ul className="text-sm text-slate-700 space-y-2">
                  <li>• Collaboration avec collègues de <strong>différents pays</strong></li>
                  <li>• <strong>Vision globale</strong> des enjeux professionnels</li>
                  <li>• Compétences en <strong>communication internationale</strong></li>
                  <li>• Pratiques professionnelles internationales</li>
                </ul>
              </div>
            </div>
            <p className="text-sm italic mt-4">
              Cette immersion linguistique a été un tournant décisif dans mon parcours, renforçant ma maîtrise 
              de l'anglais et ma capacité à m'exprimer naturellement en contexte professionnel international.
            </p>
          </div>
        </motion.section>

        {/* Stack technique */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">Stack technique</h2>
          <div className="flex flex-wrap gap-3">
            {['Autodesk Inventor Pro', 'C#', 'MySQL', 'IoT', 'GPS Tracking', 
              'Programmation embarquée', 'Modélisation 3D', 'CAO', 'Prototypage', 
              'Mécatronique', 'Industry 4.0', 'Robotique'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.section>

        {/* Résultats & Impact */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">Résultats & Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">5</div>
              <div className="text-sm text-slate-700 font-semibold">Missions complétées</div>
              <div className="text-xs text-slate-600 mt-1">IoT, Robot, C#, CAO, Sécurité</div>
            </div>
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">3</div>
              <div className="text-sm text-slate-700 font-semibold">Mois de stage</div>
              <div className="text-xs text-slate-600 mt-1">Mai à Août 2023</div>
            </div>
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-sm text-slate-700 font-semibold">Anglophone</div>
              <div className="text-xs text-slate-600 mt-1">Environnement international</div>
            </div>
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">CAC40</div>
              <div className="text-sm text-slate-700 font-semibold">Entreprise</div>
              <div className="text-xs text-slate-600 mt-1">Leader semi-conducteurs</div>
            </div>
          </div>
        </motion.section>

        {/* Recommandation LinkedIn */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card"
        >
          <h2 className="heading-3 text-navy-900 mb-6">Recommandation LinkedIn</h2>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Texte à gauche */}
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6">
              <p className="text-slate-700 leading-relaxed">
                <strong className="text-navy-900">Howard Tang</strong> dirigeait l'équipe 
                <strong className="text-navy-900"> Industrial Engineering 4.0</strong> (IoT & Software Development) 
                chez STMicroelectronics à Malte durant mon stage. En tant que 
                <strong className="text-navy-900"> Site Head of Industrial Engineering 4.0 (Director)</strong>, 
                il managait une équipe de 30 personnes issues de plus de 10 nationalités dans 
                <strong className="text-navy-900"> la plus grande usine de ST à Malte</strong>. 
                Son expertise en Industry 4.0, robotisation, digitalisation et IA a été déterminante 
                pour mon apprentissage et ma compréhension des enjeux de la production intelligente 
                à grande échelle.
              </p>
            </div>
            {/* Image à droite - plus grande */}
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              <img
                src="/images/STM/Reco_HowardTang.png"
                alt="Recommandation LinkedIn de Howard Tang pour Lucas Hirschauer"
                className="w-full h-auto"
              />
            </div>
          </div>
        </motion.section>

        {/* Réflexion personnelle */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-slate-50 to-white border-2 border-blue-200"
        >
          <h2 className="heading-3 text-navy-900 mb-4">Ce que ce stage m'a appris</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Ce stage au sein de l'équipe IE4.0 IoT and Software Development a été une <strong className="text-navy-900">
            expérience incroyable</strong>. J'ai eu la chance de travailler sur des <strong className="text-navy-900">
            projets passionnants</strong>, de collaborer avec des professionnels expérimentés et de développer 
            mes compétences techniques et professionnelles.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            J'ai appris à <strong className="text-navy-900">travailler en équipe</strong>, à{' '}
            <strong className="text-navy-900">communiquer efficacement</strong> dans un contexte international 
            et à résoudre des problèmes complexes. J'ai également acquis une expérience pratique de la{' '}
            <strong className="text-navy-900">conception de produits innovants</strong>, en utilisant des outils 
            avancés tels qu'Autodesk Inventor Pro et en programmant des systèmes complexes avec C#.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            J'ai eu l'occasion de me familiariser avec les <strong className="text-navy-900">enjeux de confidentialité</strong> 
            {' '}dans une grande entreprise et de développer des compétences spécialisées dans la{' '}
            <strong className="text-navy-900">gestion des données sensibles</strong>.
          </p>
          <p className="text-slate-700 leading-relaxed italic">
            Cette expérience enrichissante au sein de STMicroelectronics a eu une influence positive sur ma 
            carrière professionnelle et m'a permis de confirmer mon intérêt pour l'<strong className="text-navy-900">
            IoT, l'Industry 4.0 et l'innovation industrielle</strong>.
          </p>
        </motion.section>

        {/* Remerciements */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-blue-50 to-white"
        >
          <h2 className="heading-3 text-navy-900 mb-4">Remerciements</h2>
          <div className="space-y-3 text-sm text-slate-700">
            <p>
              <strong className="text-navy-900">Sammy Cassar</strong>, mon tuteur de stage, pour son engagement 
              exceptionnel, sa disponibilité et ses explications détaillées. Travailler avec lui a été un honneur.
            </p>
            <p>
              <strong className="text-navy-900">Gorkem</strong>, responsable des ressources humaines, pour son soutien 
              précieux dans la préparation du stage et les démarches administratives pour mon arrivée à Malte.
            </p>
            <p>
              <strong className="text-navy-900">L'équipe IE4.0 IoT and Software</strong> pour leur accueil chaleureux, 
              leur partage de connaissances et leur esprit d'équipe exceptionnel.
            </p>
            <p>
              <strong className="text-navy-900">STMicroelectronics</strong> pour m'avoir offert l'opportunité de 
              réaliser ce stage que je referai sans hésiter.
            </p>
          </div>
        </motion.section>
      </div>
    </ProjectLayout>
  )
}
