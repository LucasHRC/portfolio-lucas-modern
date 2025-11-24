import { motion } from 'framer-motion'
import { useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import ThreeAvatar from '../components/ThreeAvatar'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  useEffect(() => {
    gsap.from('.skill-card', {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.skills-grid',
        start: 'top 80%',
      },
    })
  }, [])

  const skills = [
    {
      title: 'Conception et prototypage',
      items: ['CAO SolidWorks/Fusion/Inventor', 'Impression 3D FDM & SLA', 'CNC', 'Multi-matériaux', 'Tests mécaniques'],
      icon: '🔧',
    },
    {
      title: 'Programmation et automatisation',
      items: ['n8n workflows', 'Supabase DB', 'HTML/CSS/SQL', 'Docker containers', 'APIs REST', 'IoT ESP32'],
      icon: '💻',
    },
    {
      title: 'IA & Computer Graphics',
      items: ['LLMs locaux (Ollama)', 'Rendu 3D Three.js', 'Tinygrad/ONNX', 'Whisper GPU M4', 'Agents IA'],
      icon: '🤖',
    },
    {
      title: 'Innovation & R&D',
      items: ['Design thinking', 'Ingénierie système', 'Rapid prototyping', 'Tests & validation', 'Industrialisation'],
      icon: '💡',
    },
    {
      title: 'Infrastructure & DevOps',
      items: ['Docker compose', 'Cloudflare tunnels', 'Hostinger cloud', 'Mac Mini M4 serveur', 'Volumes persistants'],
      icon: '🖥️',
    },
    {
      title: 'R&D matérielle',
      items: ['Tests mécaniques', 'Sourcing fournisseurs', 'Pré-séries', 'Dépôt brevets', 'Validation produit'],
      icon: '⚙️',
    },
  ]

  const timeline = [
    { year: '2017', event: 'Stage Marketing & Innovation — Microsoft France' },
    { year: '2021', event: 'Entrée ESILV — Ingénieur généraliste' },
    { year: '2023', event: 'Stage STMicroelectronics (Malte) + Erasmus Riga' },
    { year: '2024', event: 'Race&Lock brevet + PianoPatch Kickstarter + M2 Creative Tech' },
    { year: '2025', event: 'Skyvioo CRM + 4hirschauer + 24H Innovation Défense' },
  ]

  return (
    <section className="min-h-screen pt-32 pb-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="heading-2 text-navy-900 mb-4">À propos</h1>
            <p className="text-xl text-slate-700 max-w-3xl mx-auto">
              Ingénieur complet : matériel, logiciel, IA, infrastructure
            </p>
          </div>

          {/* 3D + Bio approfondie */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* Avatar 3D */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-[3/4]"
            >
              <ThreeAvatar />
            </motion.div>

            {/* Bio enrichie */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col justify-center space-y-6"
            >
              <h2 className="heading-3 text-navy-900">
                Du concept au prototype en 24h
              </h2>
              
              <p className="text-base text-slate-700 leading-relaxed">
                Étudiant ingénieur en dernière année à l'ESILV (M2 Creative Technology), 
                je suis passionné par le prototypage rapide et l'innovation concrète. 
                Ma force : transformer une idée en produit fonctionnel, que ce soit un 
                objet physique breveté ou une plateforme SaaS en production.
              </p>

              <p className="text-base text-slate-700 leading-relaxed">
                Mon approche unique combine hardware et software : de la conception CAO 
                à l'automatisation IA, en passant par l'impression 3D, Docker et les serveurs 
                locaux. J'ai déposé un brevet, créé des plateformes utilisées en production, 
                et monté un serveur IA complet sur Mac Mini M4.
              </p>

              <p className="text-base text-slate-700 leading-relaxed">
                Compétences transversales : je maîtrise l'intégralité de la chaîne R&D → 
                prototypage → tests → industrialisation → déploiement. Du matériel (Race&Lock) 
                au logiciel (Skyvioo CRM, 4hirschauer), en passant par l'IoT (STMicroelectronics) 
                et l'IA locale (Ollama, Whisper GPU).
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-navy-100 text-navy-700 rounded-full text-sm font-medium">
                  Innovation & R&D
                </span>
                <span className="px-4 py-2 bg-navy-100 text-navy-700 rounded-full text-sm font-medium">
                  Prototypage rapide
                </span>
                <span className="px-4 py-2 bg-navy-100 text-navy-700 rounded-full text-sm font-medium">
                  Automatisation IA
                </span>
                <span className="px-4 py-2 bg-navy-100 text-navy-700 rounded-full text-sm font-medium">
                  Infrastructure DevOps
                </span>
              </div>
            </motion.div>
          </div>

          {/* Compétences détaillées */}
          <div className="mb-20">
            <h2 className="heading-3 text-navy-900 text-center mb-12">
              Compétences structurées
            </h2>
            <div className="skills-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  className="skill-card card hover:shadow-lg transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  <div className="text-3xl mb-4">{skill.icon}</div>
                  <h3 className="text-xl font-semibold text-navy-900 mb-3">
                    {skill.title}
                  </h3>
                  <ul className="space-y-2">
                    {skill.items.map((item, i) => (
                      <li key={i} className="text-slate-700 text-sm">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-20">
            <h2 className="heading-3 text-navy-900 text-center mb-12">
              Parcours
            </h2>
            <div className="max-w-4xl mx-auto">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start gap-6 mb-8"
                >
                  <div className="flex-shrink-0 w-20 text-right">
                    <span className="text-2xl font-bold text-navy-900">{item.year}</span>
                  </div>
                  <div className="flex-shrink-0 w-4 h-4 bg-navy-900 rounded-full mt-2" />
                  <div className="flex-grow pb-8 border-l-2 border-slate-200 pl-6 -ml-2">
                    <p className="text-base text-slate-700 font-medium">{item.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Projets side personnels */}
          <div className="bg-gradient-to-br from-navy-50 to-blue-50 rounded-3xl p-8 md:p-12">
            <h2 className="heading-3 text-navy-900 mb-6">
              Projets side personnels
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-navy-900 mb-2">Serveur IA local Mac Mini M4</h3>
                <p className="text-sm text-slate-700 mb-2">
                  Infrastructure complète : Docker (Ollama + WebUI), Cloudflare tunnel, 
                  modèles locaux, Whisper GPU M4, agents IA.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 bg-white rounded-full text-slate-600">Docker</span>
                  <span className="text-xs px-2 py-1 bg-white rounded-full text-slate-600">Ollama</span>
                  <span className="text-xs px-2 py-1 bg-white rounded-full text-slate-600">Whisper</span>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-navy-900 mb-2">Immich — Cloud photo perso</h3>
                <p className="text-sm text-slate-700 mb-2">
                  Serveur local Docker, SSD externe monté, upload massif, analyse doublons, 
                  LaunchAgent macOS, préparation HTTPS.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 bg-white rounded-full text-slate-600">Docker</span>
                  <span className="text-xs px-2 py-1 bg-white rounded-full text-slate-600">SSD</span>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-navy-900 mb-2">MyDailyAgent</h3>
                <p className="text-sm text-slate-700 mb-2">
                  Assistant santé intelligent : dashboard, analyse séances sport IA, 
                  génération recettes adaptatives, liste courses automatisée.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 bg-white rounded-full text-slate-600">React</span>
                  <span className="text-xs px-2 py-1 bg-white rounded-full text-slate-600">Supabase</span>
                  <span className="text-xs px-2 py-1 bg-white rounded-full text-slate-600">LLM</span>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-navy-900 mb-2">Tinygrad MLP/CNN MNIST</h3>
                <p className="text-sm text-slate-700 mb-2">
                  Modèle deep learning from scratch, entraînement local, export ONNX, 
                  tests WebGPU — compréhension fondamentaux ML.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 bg-white rounded-full text-slate-600">Tinygrad</span>
                  <span className="text-xs px-2 py-1 bg-white rounded-full text-slate-600">ONNX</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
