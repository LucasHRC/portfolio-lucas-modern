import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'

interface Message {
  id: number
  text: string
  isBot: boolean
}

// Modèles disponibles (excluant Whisper qui est pour la transcription)
const AVAILABLE_MODELS = [
  { value: 'qwen2.5:1.5b-instruct', label: 'qwen2.5:1.5b-instruct' },
  { value: 'qwen2.5:1.5b-instruct-q8_0', label: 'qwen2.5:1.5b-instruct-q8_0' },
  { value: 'qwen2.5:3b-instruct-q5_1', label: 'qwen2.5:3b-instruct-q5_1' },
  { value: 'qwen2.5:7b-instruct-q4_K_M', label: 'qwen2.5:7b-instruct-q4_K_M' },
  { value: 'gemma3:4b', label: 'gemma3:4b' },
  { value: 'mistral:7b', label: 'mistral:7b' },
]

// Explications pour chaque modèle
const MODEL_EXPLANATIONS: Record<string, string> = {
  'qwen2.5:1.5b-instruct': 'Le modèle qwen2.5:1.5b-instruct (1.5B paramètres) offre un bon équilibre entre taille et performance. Le suffixe "instruct" indique une optimisation pour les tâches conversationnelles et de synthèse.',
  'qwen2.5:1.5b-instruct-q8_0': 'Le modèle qwen2.5:1.5b-instruct-q8_0 (1.5B, quantisation Q8_0) est optimisé pour cette utilisation : réactivité, synthèse de réponse et pertinence. Bien que le plus petit (1.6 GB), sa quantification Q8_0 préserve la qualité tout en maximisant la vitesse d\'inférence. Les modèles les plus performants ne sont pas nécessairement les plus volumineux.',
  'qwen2.5:3b-instruct-q5_1': 'Le modèle qwen2.5:3b-instruct-q5_1 (3.1B paramètres, quantisation Q5_1) offre plus de capacité que le 1.5B au prix d\'une taille accrue (2.3 GB) et d\'une latence légèrement supérieure.',
  'qwen2.5:7b-instruct-q4_K_M': 'Le modèle qwen2.5:7b-instruct-q4_K_M (7.6B paramètres, quantisation Q4_K_M) est le plus volumineux de la série Qwen (4.7 GB). Plus de paramètres peuvent améliorer la compréhension contextuelle mais augmentent la latence.',
  'gemma3:4b': 'Le modèle gemma3:4b (4.3B paramètres, 3.3 GB) est un modèle Google optimisé pour diverses tâches. Sa taille intermédiaire offre un compromis entre performance et vitesse.',
  'mistral:7b': 'Le modèle mistral:7b (7.2B paramètres, 4.4 GB) est un modèle open-source performant. Plus volumineux, il peut offrir de meilleures capacités de raisonnement mais avec une latence accrue.',
}

const API_URL = 'http://100.121.33.109:3000/api/chat'

export default function Chatbot() {
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Bonjour ! Je suis là pour répondre à vos questions sur mon parcours et mes projets.',
      isBot: true,
    },
  ])
  const [selectedModel, setSelectedModel] = useState(AVAILABLE_MODELS[1].value) // qwen2.5:1.5b-instruct-q8_0 par défaut
  const [isLoading, setIsLoading] = useState(false)
  const [isModelMenuOpen, setIsModelMenuOpen] = useState(false)
  const [infoModel, setInfoModel] = useState<string | null>(null)
  const [showGeneralInfo, setShowGeneralInfo] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messagesContainerRef = useRef<HTMLDivElement>(null)
  const modelMenuRef = useRef<HTMLDivElement>(null)

  // Fermer le menu si on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modelMenuRef.current && !modelMenuRef.current.contains(event.target as Node)) {
        setIsModelMenuOpen(false)
      }
    }
    if (isModelMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isModelMenuOpen])

  // Scroll automatique vers le bas dans le conteneur des messages
  useEffect(() => {
    if (messagesEndRef.current && messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: 'smooth',
      })
    }
  }, [messages, isLoading])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      isBot: false,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: userMessage.text,
          model: selectedModel,
        }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Erreur API:', errorText)
        throw new Error(`Erreur ${response.status}: ${errorText}`)
      }

      const data = await response.json()
      const botMessage: Message = {
        id: Date.now() + 1,
        text: data.reply || 'Désolé, je n\'ai pas pu générer de réponse.',
        isBot: true,
      }

      setMessages((prev) => [...prev, botMessage])
    } catch (error) {
      console.error('Erreur:', error)
      const errorMessage: Message = {
        id: Date.now() + 1,
        text: 'Désolé, une erreur est survenue. Veuillez réessayer.',
        isBot: true,
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-navy-50 to-blue-50 flex flex-col w-full h-[50vh] sm:h-[60vh] lg:h-[calc(33vw*1.33)] max-h-[650px] min-h-[350px] sm:min-h-[450px]"
    >
      {/* En-tête du chatbot */}
      <div className="bg-gradient-to-r from-navy-900 to-navy-800 p-4 text-white">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Chat Assistant</h3>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-300 font-medium">Modèle LLM</label>
            <button
              type="button"
              onClick={() => setShowGeneralInfo(!showGeneralInfo)}
              className="w-4 h-4 rounded-full bg-navy-600/50 hover:bg-navy-600 flex items-center justify-center transition-colors"
              title="Informations sur les modèles"
            >
              <svg className="w-3.5 h-3.5 text-slate-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          {showGeneralInfo && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-2 p-3 bg-navy-700/60 backdrop-blur-sm rounded-lg border border-navy-500/30"
            >
              <p className="text-xs text-slate-200 leading-relaxed">
                Le choix du modèle permet de constater que les modèles les plus performants et optimisés ne sont pas nécessairement les plus volumineux. 
                Le paramètre "B" (milliards de paramètres) indique la taille du modèle, mais la quantification (Q8_0, Q5_1, Q4_K_M) et l'optimisation pour des tâches spécifiques influencent davantage la pertinence et la réactivité. 
                Le modèle par défaut <strong>qwen2.5:1.5b-instruct-q8_0</strong> est le plus petit (1.6 GB) mais le plus adapté pour cette utilisation : réactivité, synthèse de réponse et pertinence.
              </p>
            </motion.div>
          )}
          <div className="relative flex gap-2" ref={modelMenuRef}>
            <button
              type="button"
              onClick={() => setIsModelMenuOpen(!isModelMenuOpen)}
              disabled={isLoading}
              className="flex-1 bg-navy-700/80 backdrop-blur-sm text-white px-4 py-2.5 rounded-xl border border-navy-500/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 hover:bg-navy-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium shadow-lg flex items-center justify-between"
            >
              <span>{AVAILABLE_MODELS.find(m => m.value === selectedModel)?.label}</span>
              <svg 
                className={`w-4 h-4 text-slate-300 transition-transform duration-200 ${isModelMenuOpen ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {isModelMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 mt-2 bg-navy-800/95 backdrop-blur-md rounded-xl border border-navy-500/50 shadow-2xl z-50 overflow-hidden"
              >
                {AVAILABLE_MODELS.map((model) => (
                  <div
                    key={model.value}
                    className={`w-full px-4 py-3 text-sm font-medium transition-all duration-150 ${
                      selectedModel === model.value
                        ? 'bg-blue-600/30 text-blue-300 border-l-2 border-blue-400'
                        : 'text-slate-200 hover:bg-navy-700/50 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedModel(model.value)
                          setIsModelMenuOpen(false)
                        }}
                        className="flex-1 text-left"
                      >
                        {model.label}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setInfoModel(infoModel === model.value ? null : model.value)
                        }}
                        className="flex-shrink-0 w-5.5 h-5.5 rounded-full bg-navy-600/50 hover:bg-navy-600 flex items-center justify-center transition-colors"
                        title="Informations sur le modèle"
                      >
                        <svg className="w-4 h-4 text-slate-300" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </button>
                      {selectedModel === model.value && (
                        <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    {infoModel === model.value && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 pt-3 border-t border-navy-600/50"
                      >
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {MODEL_EXPLANATIONS[model.value]}
                        </p>
                      </motion.div>
                    )}
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Zone de messages */}
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                message.isBot
                  ? 'bg-white text-slate-700 shadow-sm'
                  : 'bg-navy-900 text-white'
              }`}
            >
              <div className="text-sm leading-relaxed prose prose-sm max-w-none">
                <ReactMarkdown
                  components={{
                    p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                    em: ({ children }) => <em className="italic">{children}</em>,
                    ul: ({ children }) => <ul className="list-disc list-inside mb-2 space-y-1">{children}</ul>,
                    ol: ({ children }) => <ol className="list-decimal list-inside mb-2 space-y-1">{children}</ol>,
                    li: ({ children }) => <li className="ml-2">{children}</li>,
                    h1: ({ children }) => <h1 className="text-base font-bold mb-2 mt-2">{children}</h1>,
                    h2: ({ children }) => <h2 className="text-sm font-bold mb-1 mt-2">{children}</h2>,
                    h3: ({ children }) => <h3 className="text-sm font-semibold mb-1 mt-2">{children}</h3>,
                    code: ({ children }) => (
                      <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs font-mono">
                        {children}
                      </code>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className="border-l-2 border-slate-300 pl-2 italic my-2">
                        {children}
                      </blockquote>
                    ),
                    a: ({ href, children }) => {
                      // Si c'est un lien interne (commence par /), utiliser React Router
                      if (href && href.startsWith('/')) {
                        return (
                          <a
                            href={href}
                            onClick={(e) => {
                              e.preventDefault()
                              navigate(href)
                            }}
                            className="text-blue-600 hover:text-blue-800 underline cursor-pointer"
                          >
                            {children}
                          </a>
                        )
                      }
                      // Sinon, lien externe normal
                      return (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 underline"
                        >
                          {children}
                        </a>
                      )
                    },
                  }}
                >
                  {message.text}
                </ReactMarkdown>
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white text-slate-700 shadow-sm rounded-2xl px-4 py-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-navy-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-navy-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-navy-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Zone de saisie */}
      <form onSubmit={handleSubmit} className="border-t border-slate-200 p-4 bg-white" onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSubmit(e as any)
              }
            }}
            placeholder="Tapez votre message..."
            disabled={isLoading}
            className="flex-1 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-6 py-2 bg-navy-900 text-white rounded-lg font-medium hover:bg-navy-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? '...' : 'Envoyer'}
          </button>
        </div>
      </form>
    </motion.div>
  )
}

