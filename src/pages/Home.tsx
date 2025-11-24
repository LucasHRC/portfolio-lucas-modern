import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ThreeAvatar from '../components/ThreeAvatar'

// ⚠️ Page d'accueil volontairement simplifiée pour garantir une lisibilité maximale
// TOUT le texte important est en noir pur via les classes Tailwind (`text-black`, `bg-black`)

export default function Home() {
  return (
    <section className="min-h-screen pt-32 flex items-center bg-white">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="mb-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-black">
              Lucas Hirschauer
              <span className="block mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold text-black">
                Ingénieur Innovation & R&D
              </span>
            </h1>

            <p className="mb-6 text-lg sm:text-xl leading-relaxed font-semibold text-black">
              Je transforme des idées en prototypes fonctionnels — du hardware à l'IA, 
              de la modélisation 3D aux automatisations complètes.
            </p>

            <p className="mb-6 text-base leading-relaxed font-semibold text-black">
              Étudiant ingénieur en dernière année à l'ESILV (Creative Technology), 
              je conçois des solutions matérielles et logicielles innovantes : 
              produits brevetés, systèmes IoT, plateformes SaaS en production, 
              et serveurs IA locaux.
            </p>

            <p className="mb-10 text-base leading-relaxed font-medium text-black">
              De la conception CAO à l'automatisation n8n, en passant par le deep learning 
              et Docker, je maîtrise l'intégralité de la chaîne : R&D, prototypage, 
              tests et déploiement.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Link 
                to="/about" 
                className="px-8 py-4 rounded-lg font-semibold text-base bg-black text-white hover:bg-black/90 transition-colors shadow-lg"
              >
                À propos
              </Link>
              <Link 
                to="/portfolio" 
                className="px-8 py-4 rounded-lg font-semibold text-base bg-white text-black border-2 border-black hover:bg-slate-50 transition-colors shadow-lg"
              >
                Portfolio
              </Link>
              <a
                href="mailto:lucas.hirschauer@gmail.com"
                className="px-8 py-4 rounded-lg font-semibold text-base bg-white text-black border-2 border-black hover:bg-slate-50 transition-colors shadow-lg"
              >
                Me contacter
              </a>
            </div>
          </div>

          {/* 3D Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-[420px] lg:h-[620px] relative"
          >
            <ThreeAvatar />
          </motion.div>
        </div>

        {/* Section Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-3 gap-8"
        >
          <div className="text-center">
            <div className="text-4xl font-bold mb-2 text-black">10+</div>
            <div className="text-sm font-semibold text-black">
              Projets techniques menés sur 5 ans
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-2 text-black">1</div>
            <div className="text-sm font-semibold text-black">
              Brevet déposé (Race&amp;Lock)
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-2 text-black">4</div>
            <div className="text-sm font-semibold text-black">
              Domaines clés : IA, 3D, IoT, automatisation
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

