import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { useLocalLLM } from '../hooks/useLocalLLM'
import {
  MODELS,
  getDefaultModel,
  detectDeviceType,
  getModelsForProfile,
  formatTime,
} from '../utils/modelConfig'
import type { ModelConfig } from '../utils/modelConfig'
import { REFERENCE_SPEED_MBPS } from '../utils/speedTest'

interface Message {
  id: number
  text: string
  isBot: boolean
}

// Composant pour l'indicateur d'état
function StatusIndicator({
  status,
  progress,
  loadingStatus,
}: {
  status: 'loading' | 'ready' | 'error' | 'generating'
  progress?: number
  loadingStatus?: string
}) {
  const statusConfig = {
    loading: {
      color: 'bg-amber-400',
      pulse: true,
      text: loadingStatus || `Chargement ${progress ? `${Math.round(progress * 100)}%` : '...'}`,
    },
    ready: { color: 'bg-emerald-400', pulse: false, text: 'Pret' },
    error: { color: 'bg-red-400', pulse: false, text: 'Erreur' },
    generating: { color: 'bg-blue-400', pulse: true, text: 'Generation...' },
  }

  const config = statusConfig[status]

  return (
    <div className="flex items-center gap-2">
      <span
        className={`w-2 h-2 rounded-full ${config.color} ${config.pulse ? 'animate-pulse' : ''}`}
      />
      <span className="text-xs text-slate-400 font-medium truncate max-w-[150px]">{config.text}</span>
    </div>
  )
}

// Modal de confirmation de changement de modèle
function ModelConfirmModal({
  model,
  estimatedTime,
  onConfirm,
  onCancel,
}: {
  model: ModelConfig
  estimatedTime: string
  onConfirm: () => void
  onCancel: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl"
      >
        <h4 className="text-lg font-bold text-slate-800 mb-2">Changer de modele ?</h4>
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-slate-700 font-semibold">{model.name}</span>
            <span
              className={`text-xs px-2 py-0.5 rounded-full ${
                model.level === 'fast'
                  ? 'bg-emerald-100 text-emerald-700'
                  : model.level === 'standard'
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {model.level === 'fast' ? 'Rapide' : model.level === 'standard' ? 'Standard' : 'Expert'}
            </span>
          </div>
          <p className="text-sm text-slate-500 mb-3">{model.description}</p>
          <div className="flex gap-4 text-xs text-slate-400">
            <span>{model.sizeLabel}</span>
            <span>~{estimatedTime}</span>
            <span>{model.device === 'mobile' ? 'Mobile' : 'PC'}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors"
          >
            Confirmer
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Chatbot() {
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Bonjour ! Posez-moi une question sur Lucas, ses projets ou ses competences.",
      isBot: true,
    },
  ])
  const [selectedModel, setSelectedModel] = useState<ModelConfig>(getDefaultModel())
  const [pendingModel, setPendingModel] = useState<ModelConfig | null>(null)
  const [isModelMenuOpen, setIsModelMenuOpen] = useState(false)

  const [deviceType] = useState(() => detectDeviceType())

  // Modèles recommandés selon le device
  const [recommendedModels] = useState(() => getModelsForProfile(deviceType, 'standard'))

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messagesContainerRef = useRef<HTMLDivElement>(null)
  const modelMenuRef = useRef<HTMLDivElement>(null)

  const {
    isReady,
    isLoading,
    isModelLoading,
    loadingProgress,
    loadingStatus,
    loadingDetails,
    error,
    generateResponse,
    loadModel,
    currentModel,
  } = useLocalLLM(selectedModel)

  // Déterminer le statut global
  const getStatus = (): 'loading' | 'ready' | 'error' | 'generating' => {
    if (error) return 'error'
    if (isModelLoading) return 'loading'
    if (isLoading) return 'generating'
    if (isReady) return 'ready'
    return 'loading'
  }

  // Charger le modèle si changement
  useEffect(() => {
    if (selectedModel.id !== currentModel?.id && !isModelLoading) {
      loadModel(selectedModel)
    }
  }, [selectedModel, currentModel, isModelLoading, loadModel])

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

  // Scroll automatique
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: 'smooth',
      })
    }
  }, [messages, isLoading])

  // Lancer le speed test
  // Calculer le temps estimé pour un modèle (basé sur 300 Mbps)
  const getEstimatedTime = useCallback((model: ModelConfig): string => {
    return formatTime(model.estimatedSeconds)
  }, [])

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLInputElement>
  ) => {
    e.preventDefault()
    e.stopPropagation()

    if (!input.trim() || isLoading || !isReady) return

    const currentInput = input.trim()
    
    // Vider l'input immédiatement pour feedback visuel instantané
    setInput('')

    // Créer les messages immédiatement
    const userMessage: Message = {
      id: Date.now(),
      text: currentInput,
      isBot: false,
    }
    
    const botMessageId = Date.now() + 1
    const botMessage: Message = {
      id: botMessageId,
      text: '',
      isBot: true,
    }

    // Mettre à jour l'UI immédiatement
    setMessages((prev) => [...prev, userMessage, botMessage])

    // Décaler l'appel async pour éviter le freeze
    setTimeout(async () => {
      try {
        const historyForContext = messages
          .filter((msg) => msg.id !== botMessageId)
          .map((msg) => ({
            role: (msg.isBot ? 'assistant' : 'user') as 'user' | 'assistant',
            content: msg.text,
          }))

        const response = await generateResponse(currentInput, historyForContext, (streamingText) => {
          setMessages((prev) =>
            prev.map((msg) => (msg.id === botMessageId ? { ...msg, text: streamingText } : msg))
          )
          requestAnimationFrame(() => {
            if (messagesContainerRef.current) {
              messagesContainerRef.current.scrollTo({
                top: messagesContainerRef.current.scrollHeight,
                behavior: 'smooth',
              })
            }
          })
        })

        setMessages((prev) =>
          prev.map((msg) => (msg.id === botMessageId ? { ...msg, text: response } : msg))
        )
      } catch (err) {
        console.error('Erreur:', err)
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === botMessageId ? { ...msg, text: 'Erreur. Veuillez reessayer.' } : msg
          )
        )
      }
    }, 0)
  }

  const handleModelSelect = (model: ModelConfig) => {
    if (model.id === selectedModel.id) {
      setIsModelMenuOpen(false)
      return
    }
    setPendingModel(model)
    setIsModelMenuOpen(false)
  }

  const confirmModelChange = () => {
    if (pendingModel) {
      setSelectedModel(pendingModel)
      setPendingModel(null)
    }
  }

  // Obtenir le badge de niveau
  const getLevelBadge = (level: 'fast' | 'standard' | 'expert') => {
    const config = {
      fast: { label: 'Rapide', color: 'bg-emerald-100 text-emerald-700' },
      standard: { label: 'Standard', color: 'bg-amber-100 text-amber-700' },
      expert: { label: 'Expert', color: 'bg-red-100 text-red-700' },
    }
    return config[level]
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-xl flex flex-col w-full h-[50vh] sm:h-[60vh] lg:h-[calc(33vw*1.33)] max-h-[650px] min-h-[350px] sm:min-h-[450px]"
    >
      {/* Modal de confirmation */}
      <AnimatePresence>
        {pendingModel && (
          <ModelConfirmModal
            model={pendingModel}
            estimatedTime={getEstimatedTime(pendingModel)}
            onConfirm={confirmModelChange}
            onCancel={() => setPendingModel(null)}
          />
        )}
      </AnimatePresence>

      {/* Header compact */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Titre + Status + Info */}
          <div className="flex items-center gap-2">
            <h3 className="text-white font-semibold text-sm">Des questions ?</h3>
            {/* Bouton info */}
            <div className="relative group">
              <button
                type="button"
                className="w-5 h-5 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white text-xs font-bold transition-colors"
              >
                i
              </button>
              {/* Tooltip */}
              <div className="absolute left-0 top-full mt-2 w-72 p-3 bg-white rounded-lg shadow-xl border border-slate-200 text-xs text-slate-600 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <p className="font-semibold text-slate-800 mb-2">Chatbot IA local (WebGPU)</p>
                <p className="mb-2">Projet de cours ESILV - Creative Technology. Le modele LLM tourne directement dans votre navigateur via WebGPU, sans serveur externe.</p>
                
                <div className="border-t border-slate-200 pt-2 mt-2">
                  <p className="font-semibold text-slate-700 mb-1">Modeles disponibles</p>
                  <p className="text-slate-500 mb-2">Temps calculés sur une connexion de {REFERENCE_SPEED_MBPS} Mbps.</p>
                  
                  <div className="bg-slate-50 rounded p-2">
                    <ul className="text-[10px] text-slate-600 space-y-1">
                      <li><span className="font-medium">Llama 3.2 1B Instruct</span> — 700 Mo — ~19s</li>
                      <li><span className="font-medium">Llama 3.2 3B Instruct</span> — 1.8 Go — ~48s</li>
                      <li><span className="font-medium">Phi 3.5 Mini Instruct (3.8B)</span> — 2.3 Go — ~62s</li>
                    </ul>
                  </div>
                </div>
                
                <p className="text-slate-400 mt-2">Posez vos questions sur Lucas, ses projets ou ses competences.</p>
              </div>
            </div>
            <div className="ml-2">
              <StatusIndicator status={getStatus()} progress={loadingProgress} loadingStatus={loadingStatus} />
            </div>
          </div>

          {/* Sélecteur de modèle compact */}
          <div className="flex items-center gap-2">
            <span className="text-white text-xs font-medium">Choisissez votre LLM</span>
            <div className="relative" ref={modelMenuRef}>
              <button
                type="button"
                onClick={() => setIsModelMenuOpen(!isModelMenuOpen)}
                disabled={isLoading || isModelLoading}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-medium transition-all disabled:opacity-50"
              >
                <span className="max-w-[100px] truncate">{selectedModel?.name || currentModel?.name || 'Modele'}</span>
              <svg
                className={`w-3 h-3 transition-transform ${isModelMenuOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <AnimatePresence>
              {isModelMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -5, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -5, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50"
                >
                  {/* Header du menu */}
                  <div className="p-3 bg-slate-50 border-b border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs text-slate-600 font-medium">Choisir un modele</p>
                      <span className="text-[10px] text-slate-400">{deviceType === 'mobile' ? 'Mobile' : 'PC'}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 bg-slate-100 rounded p-2">
                      <p className="font-medium text-slate-600 mb-1">Temps estimés (connexion {REFERENCE_SPEED_MBPS} Mbps) :</p>
                      <p>Rapide ~19s • Standard ~48s • Expert ~62s</p>
                    </div>
                  </div>

                  <div className="max-h-72 overflow-y-auto">
                    {/* Modèles recommandés */}
                    {recommendedModels && (
                      <>
                        <div className="px-3 py-2 bg-blue-50 border-b border-blue-100">
                          <p className="text-[10px] text-blue-600 font-semibold uppercase tracking-wide">
                            Recommandes pour vous
                          </p>
                        </div>
                        {(['fast', 'standard', 'expert'] as const).map((level) => {
                          const model = recommendedModels[level]
                          const badge = getLevelBadge(level)
                          const estimatedTime = getEstimatedTime(model)

                          return (
                            <button
                              key={`rec-${model.id}`}
                              type="button"
                              onClick={() => handleModelSelect(model)}
                              className={`w-full px-3 py-2.5 text-left transition-colors border-l-2 ${
                                selectedModel.id === model.id
                                  ? 'bg-blue-50 border-blue-500'
                                  : 'hover:bg-slate-50 border-transparent'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium text-slate-800 truncate">{model.name}</span>
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${badge.color}`}>
                                      {badge.label}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-xs text-slate-400">{model.sizeLabel}</span>
                                    <span className="text-slate-300">•</span>
                                    <span className="text-xs text-slate-500">{estimatedTime}</span>
                                  </div>
                                </div>
                                {selectedModel.id === model.id && (
                                  <svg className="w-4 h-4 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path
                                      fillRule="evenodd"
                                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                )}
                              </div>
                            </button>
                          )
                        })}
                        <div className="h-px bg-slate-200" />
                      </>
                    )}

                    {/* Tous les modèles */}
                    <div className="px-3 py-2 bg-slate-50 border-b border-slate-100">
                      <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wide">Tous les modeles</p>
                    </div>
                    {MODELS.filter(
                      (m) =>
                        !recommendedModels ||
                        (m.id !== recommendedModels.fast.id &&
                          m.id !== recommendedModels.standard.id &&
                          m.id !== recommendedModels.expert.id)
                    ).map((model) => {
                      const badge = getLevelBadge(model.level)
                      const estimatedTime = getEstimatedTime(model)

                      return (
                        <button
                          key={model.id}
                          type="button"
                          onClick={() => handleModelSelect(model)}
                          className={`w-full px-3 py-2.5 text-left transition-colors ${
                            selectedModel.id === model.id
                              ? 'bg-blue-50 border-l-2 border-blue-500'
                              : 'hover:bg-slate-50 border-l-2 border-transparent'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-slate-800 truncate">{model.name}</span>
                                <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${badge.color}`}>
                                  {badge.label}
                                </span>
                                {model.default && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 font-medium">
                                    Defaut
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-xs text-slate-400">{model.sizeLabel}</span>
                                <span className="text-slate-300">•</span>
                                <span className="text-xs text-slate-500">{estimatedTime}</span>
                                <span className="text-slate-300">•</span>
                                <span className={`text-xs ${model.device === 'mobile' ? 'text-emerald-500' : 'text-blue-500'}`}>
                                  {model.device === 'mobile' ? 'Mobile' : 'PC'}
                                </span>
                              </div>
                            </div>
                            {selectedModel.id === model.id && (
                              <svg className="w-4 h-4 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            )}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Barre de progression détaillée */}
        <AnimatePresence>
          {isModelLoading && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3"
            >
              <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
                <span className="flex-1 truncate">
                  {loadingStatus || `Chargement ${currentModel?.name || selectedModel.name}...`}
                </span>
                <span className="ml-2 font-medium">{Math.round(loadingProgress * 100)}%</span>
              </div>
              <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-400 to-indigo-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${loadingProgress * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Détails de chargement */}
              {loadingDetails && (
                <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                  <div className="flex items-center gap-3">
                    <span>{loadingDetails.downloadedMB} / {loadingDetails.totalMB} Mo</span>
                    <span>Ecoule: {loadingDetails.elapsedSeconds}s</span>
                  </div>
                  {loadingDetails.estimatedRemainingSeconds > 0 && (
                    <span>Restant: ~{loadingDetails.estimatedRemainingSeconds}s</span>
                  )}
                </div>
              )}

              {currentModel && !loadingDetails && (
                <div className="mt-1.5 flex items-center gap-3 text-[10px] text-slate-400">
                  <span>{currentModel.sizeLabel}</span>
                  <span>~{getEstimatedTime(currentModel)}</span>
                  <span>{currentModel.device === 'mobile' ? 'Mobile' : 'PC'}</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Erreur */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-2 px-3 py-2 bg-red-500/20 border border-red-500/30 rounded-lg text-xs text-red-200"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Zone de messages */}
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
                message.isBot
                  ? 'bg-white text-slate-700 shadow-sm border border-slate-100'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
              }`}
            >
              {message.isBot && message.text === '' ? (
                <div className="flex items-center gap-1.5 py-1">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              ) : (
                <div className="text-sm leading-relaxed prose prose-sm max-w-none prose-slate">
                  <ReactMarkdown
                    components={{
                      p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                      strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                      ul: ({ children }) => (
                        <ul className="list-disc list-inside mb-2 space-y-0.5 text-sm">{children}</ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="list-decimal list-inside mb-2 space-y-0.5 text-sm">{children}</ol>
                      ),
                      li: ({ children }) => <li>{children}</li>,
                      h1: ({ children }) => <h1 className="text-base font-bold mb-1">{children}</h1>,
                      h2: ({ children }) => <h2 className="text-sm font-bold mb-1">{children}</h2>,
                      h3: ({ children }) => <h3 className="text-sm font-semibold mb-1">{children}</h3>,
                      code: ({ children }) => (
                        <code className="bg-slate-100 px-1 py-0.5 rounded text-xs font-mono">{children}</code>
                      ),
                      a: ({ href, children }) => {
                        if (href && href.startsWith('/')) {
                          return (
                            <a
                              href={href}
                              onClick={(e) => {
                                e.preventDefault()
                                navigate(href)
                              }}
                              className="text-blue-600 hover:text-blue-800 underline cursor-pointer font-medium"
                            >
                              {children}
                            </a>
                          )
                        }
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
              )}
            </div>
          </motion.div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Zone de saisie */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          handleSubmit(e)
        }}
        className="border-t border-slate-200 p-3 bg-white"
        noValidate
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                e.stopPropagation()
                if (!isLoading && isReady && input.trim()) {
                  handleSubmit(e)
                }
              }
            }}
            placeholder={isReady ? 'Votre question...' : 'Chargement du modele...'}
            disabled={isLoading || !isReady}
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white disabled:opacity-50 disabled:cursor-not-allowed text-sm transition-all"
          />
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              handleSubmit(e)
            }}
            disabled={isLoading || !input.trim() || !isReady}
            className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg disabled:shadow-none"
          >
            {isLoading ? (
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  )
}
