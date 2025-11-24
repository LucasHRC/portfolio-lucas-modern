import ProjectLayout from '../../components/ProjectLayout'
import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

export default function RaceLock() {
  const [selectedJournal, setSelectedJournal] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const imageRef = useRef<HTMLImageElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Réinitialiser zoom et position quand on change d'image
  useEffect(() => {
    if (selectedJournal) {
      setZoom(1)
      setPosition({ x: 0, y: 0 })
    }
  }, [selectedJournal])

  // Gestion du zoom avec la molette
  useEffect(() => {
    if (!selectedJournal || !containerRef.current) return

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      const delta = e.deltaY > 0 ? -0.1 : 0.1
      setZoom((prev) => Math.max(0.5, Math.min(5, prev + delta)))
    }

    containerRef.current.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      containerRef.current?.removeEventListener('wheel', handleWheel)
    }
  }, [selectedJournal])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true)
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(5, prev + 0.5))
  }

  const handleZoomOut = () => {
    setZoom((prev) => {
      const newZoom = Math.max(0.5, prev - 0.5)
      if (newZoom <= 1) {
        setPosition({ x: 0, y: 0 })
      }
      return newZoom
    })
  }

  const handleResetZoom = () => {
    setZoom(1)
    setPosition({ x: 0, y: 0 })
  }
  return (
    <ProjectLayout
      title="Race&Lock"
      subtitle="Cadenas vélo à triple usage — Co-inventeur avec Gaëtan Hirschauer"
      tags={['Hardware', '3D', 'Innovation', 'Brevet', 'Industrialisation', 'Entrepreneuriat']}
      prevProject={{ id: 'mydailyagent', title: 'MyDailyAgent' }}
      nextProject={{ id: '4hirschauer', title: 'Plateforme 4hirschauer' }}
    >
      <div className="space-y-16">
        {/* Hero avec logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="w-64 h-32 flex items-center justify-center">
            <img
              src="/images/R&L/Logo_FondBlanc.png"
              alt="Logo Race&Lock"
              className="max-w-full max-h-full object-contain"
              loading="eager"
            />
          </div>
          <div className="text-center">
            <a
              href="https://raceandlock.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <span>Visiter le site Race&Lock</span>
              <span>→</span>
            </a>
          </div>
        </motion.div>

        {/* Vidéo démo - au début, plus petite, autoplay et loop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="w-full max-w-2xl rounded-2xl overflow-hidden bg-black shadow-lg">
            <video
              src="/images/R&L/R&L Demo Rapide.mp4"
              controls
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto"
              poster="/images/R&L/Logo_FondBlanc.png"
            >
              Votre navigateur ne supporte pas la lecture de vidéos.
            </video>
          </div>
        </motion.div>

        {/* MA CONTRIBUTION EN PREMIER - Focus portfolio */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">Ma contribution (co-inventeur)</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Conception 3D & R&D</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• <strong>Modélisation 3D complète</strong> (Fusion 360, SolidWorks)</li>
                <li>• Études mécaniques et contraintes d'usage</li>
                <li>• Analyse des points de rupture et optimisation géométrique</li>
                <li>• Design des dispositifs de serrage et tubes</li>
                <li>• Ergonomie et positionnement des accoudoirs</li>
                <li>• Simulations de résistance et validation CAO</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Prototypage & Tests</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• <strong>Prototypes FDM, SLA, multi-matériaux</strong></li>
                <li>• Tests de résistance mécanique en conditions réelles</li>
                <li>• Tests d'usure et de durabilité</li>
                <li>• Itérations rapides basées sur feedback utilisateurs</li>
                <li>• Validation ergonomie position aérodynamique</li>
                <li>• Optimisation des tolérances et ajustements</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Industrialisation</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• <strong>Sourcing fournisseurs</strong> métallurgie et usinage</li>
                <li>• Montage pré-série (50+ unités)</li>
                <li>• Installation sur vélos clients à Clamart</li>
                <li>• Collecte retours utilisateurs et améliorations</li>
                <li>• Optimisation processus de production</li>
                <li>• Gestion qualité et contrôle dimensionnel</li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-navy-900 mb-3">Propriété Intellectuelle & Communication</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• <strong>Dépôt de brevet</strong> (co-inventeur avec Gaëtan)</li>
                <li>• Branding et identité visuelle</li>
                <li>• Pitch investisseurs (finaliste Moovjee 2023)</li>
                <li>• Présentation salon Vélo in Paris</li>
                <li>• Relations presse (Frandroid, etc.)</li>
              </ul>
            </div>
          </div>

          {/* Images côte à côte - Vue Transparente et Guidon&RL */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-lg">
              <img
                src="/images/R&L/Vue Transparente de la fixation.png"
                alt="Vue transparente de la fixation Race&Lock"
                className="w-full h-auto"
                loading="eager"
              />
            </div>
            <div className="rounded-2xl overflow-hidden bg-transparent flex items-center justify-center">
              <img
                src="/images/R&L/Guidon&RL.png"
                alt="Race&Lock installé sur guidon"
                className="w-full h-auto"
                style={{ transform: 'rotate(180deg)' }}
                loading="eager"
              />
            </div>
          </div>
        </motion.section>

        {/* Storytelling - L'origine */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 md:p-12"
        >
          <h2 className="heading-3 text-navy-900 mb-6">L'origine du projet</h2>
          <div className="space-y-4 text-slate-700 leading-relaxed">
            <p>
              <strong className="text-navy-900">Mon frère Gaëtan et moi sommes triathlètes.</strong> 
              {' '}Depuis des années, nous faisons tous nos déplacements en vélo — entraînements, 
              compétitions, trajets quotidiens. Et comme beaucoup de cyclistes urbains, nous avons 
              eu <strong className="text-navy-900">énormément de problèmes de vol de vélo</strong>, 
              nous contraignant à utiliser des cadenas en U : plus lourds, plus encombrants, mais 
              plus sécurisants.
            </p>
            <p>
              Le déclic est venu quand nous avons voulu adopter une <strong className="text-navy-900">
              position aérodynamique sur nos guidons</strong> pour mieux combattre le vent, même 
              pour un simple trajet. Nous avons alors pensé : <em>"Et si on trouvait une solution 
              pour accrocher ce cadenas sur le guidon ?"</em>
            </p>
            <p>
              L'idée était simple : <strong className="text-navy-900">donner une utilité au cadenas 
              en U sur le vélo pour justifier son poids et équilibrer le vélo</strong>. Au lieu de 
              le transporter comme un fardeau, pourquoi ne pas en faire un prolongateur de guidon 
              fonctionnel ?
            </p>
          </div>
        </motion.section>

        {/* Principe de fonctionnement avec schéma */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">Principe de fonctionnement</h2>
          
          {/* Schéma éclaté - Essayer plusieurs chemins */}
          <div className="mb-8 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-lg flex justify-center p-4">
            <img
              src="/images/R&L/RL_Eclate_avec_1234.png"
              alt="Schéma éclaté Race&Lock avec numérotation"
              className="max-w-full h-auto max-h-[500px] w-auto object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                // Fallback vers le fichier avec accent
                if (!target.dataset.tried1) {
                  target.dataset.tried1 = 'true';
                  target.src = "/images/R&L/R&L Eclaté avec 1,2,3,4.png";
                } else if (!target.dataset.tried2) {
                  target.dataset.tried2 = 'true';
                  target.src = "/images/R&L/R&L Eclaté avec 1,2,3,4.png";
                }
              }}
            />
          </div>

          {/* Explication détaillée */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="card">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-2">Plaque molletonnée (1)</h3>
                  <p className="text-sm text-slate-700">
                    Deux "reposes bras" composés d'une plaque molletonnée pour les coudes, 
                    fixés sur les petits tubes (3). Permettent de poser les coudes pour adopter 
                    une position plus efficace et aérodynamique sur le vélo.
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-2">Cadenas en U (2)</h3>
                  <p className="text-sm text-slate-700">
                    Le cadenas en U classique. Ses deux extrémités sont insérées dans les petits 
                    tubes (3). Une fois verrouillé, il devient "prisonnier" et sert de prolongateur 
                    du guidon en posant les mains sur la partie arrondie de la forme en U.
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-2">Petits tubes (3)</h3>
                  <p className="text-sm text-slate-700">
                    Deux petits tubes qui reçoivent les extrémités du cadenas en U (2). 
                    Ils sont assemblés avec les dispositifs de serrage (4) et supportent les 
                    reposes bras (1).
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-2">Dispositifs de serrage (4)</h3>
                  <p className="text-sm text-slate-700">
                    Deux dispositifs de serrage qui fixent l'ensemble sur le guidon du vélo. 
                    Ils maintiennent les petits tubes (3) et permettent l'installation/désinstallation 
                    rapide du système.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Étapes d'assemblage */}
          <div className="card bg-gradient-to-br from-blue-50 to-white">
            <h3 className="font-semibold text-navy-900 mb-4">Assemblage en 4 étapes</h3>
            <ol className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
                <span>Les 2 extrémités de la forme en U du cadenas (2) sont insérées dans 2 petits tubes (3) assemblés par 2 dispositifs de serrage sur le guidon (4).</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
                <span>Les 2 dispositifs de serrage sur le guidon (4) sont fixés sur le guidon du vélo.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
                <span>2 "reposes bras" composés d'une plaque molletonnée pour les coudes (1) fixés sur les 2 petits tubes (3) permettent de poser les coudes pour adopter une position plus efficace en vélo.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">4</span>
                <span>En faisant dépasser les 2 extrémités de la forme en U du cadenas (2) insérées dans les 2 petits tubes (3), on peut alors verrouiller la base du cadenas en U (2). Le cadenas en U (2) est alors prisonnier et sert de prolongateurs du guidon en posant les mains sur la partie arrondie de la forme en U (2).</span>
              </li>
            </ol>
          </div>
        </motion.section>

        {/* Les 3 usages */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-3 text-navy-900 mb-6">Un produit "3 en 1"</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card bg-gradient-to-br from-red-50 to-white">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="font-semibold text-navy-900 mb-2">Mode parking</h3>
              <p className="text-sm text-slate-700">
                Le cadenas en U est l'antivol de vélo le plus robuste. En mode parking, 
                Race&Lock sécurise votre vélo avec la même efficacité qu'un cadenas U classique.
              </p>
            </div>

            <div className="card bg-gradient-to-br from-green-50 to-white">
              <div className="text-4xl mb-4">🚴</div>
              <h3 className="font-semibold text-navy-900 mb-2">Usage urbain</h3>
              <p className="text-sm text-slate-700">
                Porte-bagage avant visible du conducteur, éclairage en avant du vélo, 
                support de téléphone GPS déporté au centre du cadenas, brassard ou sacoche. 
                Tout en surveillant vos affaires.
              </p>
            </div>

            <div className="card bg-gradient-to-br from-blue-50 to-white">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="font-semibold text-navy-900 mb-2">Usage sportif</h3>
              <p className="text-sm text-slate-700">
                Prolongateur de guidon permettant une position aérodynamique et confortable. 
                Les accoudoirs permettent de poser les coudes pour une meilleure efficacité 
                contre le vent.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Avantages */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-navy-50 to-blue-50 rounded-2xl p-8 md:p-12"
        >
          <h2 className="heading-3 text-navy-900 mb-6">Les avantages Race&Lock</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">✓</span>
                <p className="text-slate-700">
                  <strong className="text-navy-900">Fonction utile, sportive et esthétique</strong> 
                  {' '}au rangement de votre cadenas en U
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">✓</span>
                <p className="text-slate-700">
                  <strong className="text-navy-900">Porte-bagage visible du conducteur</strong> 
                  {' '}ou éclairage dégagé même avec un sac
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">✓</span>
                <p className="text-slate-700">
                  <strong className="text-navy-900">Téléphone GPS déporté</strong> au centre 
                  du cadenas en U, meilleure vue ergonomique et protégé
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl">✓</span>
                <p className="text-slate-700">
                  <strong className="text-navy-900">Pas de risque de vol</strong> du prolongateur 
                  car, en mode parking, il est utilisé en cadenas
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">✓</span>
                <p className="text-slate-700">
                  <strong className="text-navy-900">Possibilité d'envisager un cadenas en U léger</strong> 
                  {' '}— l'effet dissuasif de la forme peut suffire
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">✓</span>
                <p className="text-slate-700">
                  <strong className="text-navy-900">Sécuriser son vélo n'a jamais été aussi agréable</strong>
                </p>
              </div>
            </div>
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
              <div className="text-4xl font-bold text-blue-600 mb-2">1</div>
              <div className="text-sm text-slate-700 font-semibold">Brevet déposé</div>
              <div className="text-xs text-slate-600 mt-1">Co-inventeur</div>
            </div>
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-sm text-slate-700 font-semibold">Unités pré-série</div>
              <div className="text-xs text-slate-600 mt-1">Produites & installées</div>
            </div>
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">2023</div>
              <div className="text-sm text-slate-700 font-semibold">Finaliste Moovjee</div>
              <div className="text-xs text-slate-600 mt-1">Concours jeunes entrepreneurs</div>
            </div>
            <div className="text-center card">
              <div className="text-4xl font-bold text-blue-600 mb-2">4</div>
              <div className="text-sm text-slate-700 font-semibold">Mentions presse</div>
              <div className="text-xs text-slate-600 mt-1">Frandroid + 3 journaux locaux</div>
            </div>
          </div>

          {/* Salons et médias */}
          <div className="card bg-gradient-to-br from-slate-50 to-white mb-6">
            <h3 className="font-semibold text-navy-900 mb-4">Présentations & Médias</h3>
            <div className="space-y-3 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">→</span>
                <div>
                  <strong className="text-navy-900">Salon Vélo in Paris</strong> — Présentation 
                  du produit et démonstrations en direct
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">→</span>
                <div>
                  <strong className="text-navy-900">Frandroid</strong> —{' '}
                  <a 
                    href="https://www.frandroid.com/survoltes/velo-electrique/2595879_on-a-vu-ce-cadenas-velo-3-en-1-quon-a-trouve-ultra-pratique-et-pas-forcement-tres-cher"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    Article de presse tech
                  </a>
                  {' '}mentionnant Race&Lock comme innovation vélo
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">→</span>
                <div>
                  <strong className="text-navy-900">Moovjee 2023</strong> — Finaliste du concours 
                  jeunes entrepreneurs, pitch devant jury investisseurs
                </div>
              </div>
            </div>
          </div>

          {/* Journaux locaux - Projet familial entrepreneurial */}
          <div className="card bg-gradient-to-br from-blue-50 to-white">
            <h3 className="font-semibold text-navy-900 mb-4">Reconnaissance locale — Projet familial entrepreneurial</h3>
            <p className="text-sm text-slate-700 mb-4">
              Race&Lock a été reconnu comme un <strong className="text-navy-900">projet familial entrepreneurial</strong> 
              {' '}et a fait l'objet d'articles dans plusieurs journaux locaux des Hauts-de-Seine :
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedJournal('/images/R&L/Journal de Vanves.png')}
              >
                <img
                  src="/images/R&L/Journal de Vanves.png"
                  alt="Article Journal de Vanves sur Race&Lock"
                  className="w-full h-auto"
                />
              </div>
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedJournal('/images/R&L/Journal de Issy Les Moulineaux.png')}
              >
                <img
                  src="/images/R&L/Journal de Issy Les Moulineaux.png"
                  alt="Article Journal d'Issy-les-Moulineaux sur Race&Lock"
                  className="w-full h-auto"
                />
              </div>
              <div 
                className="rounded-lg overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedJournal('/images/R&L/Journal de Clamart.png')}
              >
                <img
                  src="/images/R&L/Journal de Clamart.png"
                  alt="Article Journal de Clamart sur Race&Lock"
                  className="w-full h-auto"
                />
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2 text-center">
              Cliquez sur une image pour l'agrandir
            </p>
            <p className="text-xs text-slate-600 mt-4 italic">
              Ces articles locaux ont mis en avant notre démarche entrepreneuriale familiale et l'innovation 
              apportée par Race&Lock dans le domaine du vélo urbain.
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
            {['Fusion 360', 'SolidWorks', 'Impression 3D FDM', 'Impression 3D SLA', 
              'Tests mécaniques', 'CAO avancée', 'Prototypage rapide', 'Métallurgie', 
              'Usinage', 'Industrialisation'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.section>

        {/* Réflexion personnelle */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card bg-gradient-to-br from-slate-50 to-white border-2 border-blue-200"
        >
          <h2 className="heading-3 text-navy-900 mb-4">Ce que Race&Lock m'a appris</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Race&Lock représente <strong className="text-navy-900">mon premier projet complet, 
            du concept à l'industrialisation</strong>. En co-inventant avec mon frère Gaëtan, 
            j'ai appris l'intégralité de la chaîne : R&D, modélisation 3D, prototypage, tests mécaniques, 
            propriété intellectuelle, business model, présentation publique et relations presse.
          </p>
          <p className="text-slate-700 leading-relaxed mb-4">
            C'est aussi le projet qui m'a confirmé que <strong className="text-navy-900">
            l'innovation hardware était ma voie</strong> : transformer un problème quotidien 
            (le poids du cadenas) en solution fonctionnelle (prolongateur aérodynamique) 
            m'a montré le pouvoir de l'ingénierie créative et de la modélisation 3D.
          </p>
          <p className="text-slate-700 leading-relaxed italic">
            Aujourd'hui, Race&Lock est toujours en vente à Clamart, et chaque installation 
            me rappelle que l'innovation naît souvent de problèmes simples qu'on transforme 
            en opportunités.
          </p>
        </motion.section>
      </div>

      {/* Modal pour agrandir les journaux avec zoom */}
      {selectedJournal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95"
          onClick={() => setSelectedJournal(null)}
        >
          <div
            ref={containerRef}
            className="absolute inset-0 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{ cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
          >
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                transform: `translate(${position.x}px, ${position.y}px)`,
                transition: isDragging ? 'none' : 'transform 0.1s ease-out',
              }}
            >
              <img
                ref={imageRef}
                src={selectedJournal}
                alt="Article de journal agrandi"
                className="max-w-none rounded-lg shadow-2xl select-none"
                style={{
                  transform: `scale(${zoom})`,
                  maxWidth: 'none',
                  width: 'auto',
                  height: 'auto',
                  maxHeight: '100vh',
                }}
                draggable={false}
              />
            </div>

            {/* Contrôles de zoom */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleZoomIn()
                }}
                className="bg-white/90 hover:bg-white text-navy-900 rounded-lg p-2 shadow-lg transition-colors"
                aria-label="Zoomer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleZoomOut()
                }}
                className="bg-white/90 hover:bg-white text-navy-900 rounded-lg p-2 shadow-lg transition-colors"
                aria-label="Dézoomer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 12H4"
                  />
                </svg>
              </button>
              {zoom > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleResetZoom()
                  }}
                  className="bg-white/90 hover:bg-white text-navy-900 rounded-lg p-2 shadow-lg transition-colors text-xs"
                  aria-label="Réinitialiser"
                >
                  Reset
                </button>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedJournal(null)
                }}
                className="bg-white/90 hover:bg-white text-navy-900 rounded-lg p-2 shadow-lg transition-colors"
                aria-label="Fermer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Indicateur de zoom */}
            {zoom > 1 && (
              <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg text-sm z-10">
                Zoom: {Math.round(zoom * 100)}% • Molette pour zoomer • Glisser pour déplacer
              </div>
            )}
          </div>
        </motion.div>
      )}
    </ProjectLayout>
  )
}
