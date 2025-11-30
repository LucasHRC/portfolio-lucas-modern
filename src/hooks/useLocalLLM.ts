import { useState, useEffect, useRef, useCallback } from 'react'
import { CreateMLCEngine } from '@mlc-ai/web-llm'
import type { MLCEngineInterface } from '@mlc-ai/web-llm'
import type { ModelConfig } from '../utils/modelConfig'
import { loadContext } from '../utils/loadContext'

interface LoadingDetails {
  status: string
  progress: number
  downloadedMB: number
  totalMB: number
  elapsedSeconds: number
  estimatedRemainingSeconds: number
}

interface UseLocalLLMReturn {
  isReady: boolean
  isLoading: boolean
  isModelLoading: boolean
  loadingProgress: number
  loadingStatus: string
  loadingDetails: LoadingDetails | null
  error: string | null
  generateResponse: (
    userInput: string,
    chatHistory?: Array<{ role: 'user' | 'assistant'; content: string }>,
    onStreamUpdate?: (text: string) => void
  ) => Promise<string>
  loadModel: (model: ModelConfig) => Promise<void>
  currentModel: ModelConfig | null
}

export function useLocalLLM(initialModel: ModelConfig): UseLocalLLMReturn {
  const [isReady, setIsReady] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isModelLoading, setIsModelLoading] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [loadingStatus, setLoadingStatus] = useState<string>('')
  const [loadingDetails, setLoadingDetails] = useState<LoadingDetails | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [currentModel, setCurrentModel] = useState<ModelConfig | null>(initialModel)
  const [context, setContext] = useState<string>('')

  const engineRef = useRef<MLCEngineInterface | null>(null)
  const loadStartTimeRef = useRef<number>(0)

  // Charger le contexte au démarrage
  useEffect(() => {
    loadContext()
      .then((ctx) => {
        setContext(ctx)
      })
      .catch((err) => {
        console.error('Erreur chargement contexte:', err)
        setError('Erreur chargement contexte')
      })
  }, [])

  // Charger le modèle initial
  useEffect(() => {
    if (initialModel && context && !isModelLoading) {
      loadModel(initialModel)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialModel.id, context])

  const loadModel = useCallback(async (model: ModelConfig) => {
    try {
      setIsModelLoading(true)
      setLoadingProgress(0)
      setLoadingStatus(`Initialisation ${model.name}...`)
      setError(null)
      setIsReady(false)
      loadStartTimeRef.current = Date.now()

      // Initialiser les détails de chargement
      const totalMB = model.sizeMB || 500
      setLoadingDetails({
        status: 'Initialisation...',
        progress: 0,
        downloadedMB: 0,
        totalMB,
        elapsedSeconds: 0,
        estimatedRemainingSeconds: model.estimatedSeconds || 30,
      })

      // Décharger l'ancien modèle s'il existe
      if (engineRef.current) {
        try {
          engineRef.current = null
        } catch (err) {
          console.warn('Erreur lors du déchargement du modèle:', err)
        }
      }

      // Créer le nouveau moteur avec mlcId (ID exact pour WebLLM)
      const engine = await CreateMLCEngine(model.mlcId, {
        initProgressCallback: (report) => {
          const progress = report.progress
          setLoadingProgress(progress)

          const statusText = report.text || ''
          const percent = Math.round(progress * 100)
          const elapsedSeconds = Math.round((Date.now() - loadStartTimeRef.current) / 1000)

          // Calculer les Mo téléchargés et le temps restant estimé
          const downloadedMB = Math.round(totalMB * progress)
          let estimatedRemainingSeconds = 0
          if (progress > 0.05) {
            const totalEstimated = elapsedSeconds / progress
            estimatedRemainingSeconds = Math.round(totalEstimated - elapsedSeconds)
          }

          // Message selon l'étape
          let statusMessage = ''
          let detailStatus = ''
          if (statusText.includes('download') || statusText.includes('Fetching')) {
            statusMessage = `Téléchargement ${model.name}... ${percent}%`
            detailStatus = 'Téléchargement'
          } else if (statusText.includes('load') || statusText.includes('Loading')) {
            statusMessage = `Chargement en mémoire... ${percent}%`
            detailStatus = 'Chargement mémoire'
          } else if (statusText.includes('init') || statusText.includes('Init')) {
            statusMessage = `Initialisation WebGPU... ${percent}%`
            detailStatus = 'Init WebGPU'
          } else if (statusText.includes('compile') || statusText.includes('Compil')) {
            statusMessage = `Compilation... ${percent}%`
            detailStatus = 'Compilation'
          } else {
            statusMessage = `${percent}%`
            detailStatus = statusText || 'Chargement'
          }

          setLoadingStatus(statusMessage)
          setLoadingDetails({
            status: detailStatus,
            progress,
            downloadedMB,
            totalMB,
            elapsedSeconds,
            estimatedRemainingSeconds,
          })

          console.log(`[${model.name}] ${percent}% - ${statusText}`)
        },
      })

      engineRef.current = engine
      setCurrentModel(model)
      
      const totalTime = Math.round((Date.now() - loadStartTimeRef.current) / 1000)
      setLoadingStatus(`${model.name} prêt (${totalTime}s)`)
      setLoadingDetails({
        status: 'Prêt',
        progress: 1,
        downloadedMB: totalMB,
        totalMB,
        elapsedSeconds: totalTime,
        estimatedRemainingSeconds: 0,
      })
      
      setIsReady(true)
      setIsModelLoading(false)
      setLoadingProgress(1)

      // Effacer après 3 secondes
      setTimeout(() => {
        setLoadingStatus('')
        setLoadingDetails(null)
      }, 3000)
    } catch (err) {
      console.error('Erreur chargement modèle:', err)
      let errorMessage = 'Erreur inconnue'
      
      if (err instanceof Error) {
        const errMsg = err.message.toLowerCase()
        if (errMsg.includes('cannot find model') || errMsg.includes('model record')) {
          errorMessage = `Modèle "${model.mlcId}" non trouvé. Vérifiez que l'identifiant est correct et disponible dans le catalogue MLC.`
        } else if (errMsg.includes('webgpu') || errMsg.includes('gpu')) {
          errorMessage = 'WebGPU non disponible. Utilisez un navigateur compatible (Chrome/Edge récents).'
        } else {
          errorMessage = `Erreur chargement: ${err.message}`
        }
      }
      
      setError(errorMessage)
      setIsModelLoading(false)
      setIsReady(false)
    }
  }, [])

  const generateResponse = useCallback(
    async (
      userInput: string,
      chatHistory: Array<{ role: 'user' | 'assistant'; content: string }> = [],
      onStreamUpdate?: (text: string) => void
    ): Promise<string> => {
      if (!engineRef.current || !isReady) {
        throw new Error('Modèle non chargé')
      }

      if (!context) {
        throw new Error('Contexte non chargé')
      }

      setIsLoading(true)
      setError(null)

      try {
        // Construire les messages : système (contexte + règles) + historique récent + user
        const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = []

        // Règles supplémentaires pour renforcer l'utilisation du contexte
        const strictRules = `

# REGLES STRICTES - A RESPECTER ABSOLUMENT

1. **UNIQUEMENT LE CONTEXTE** : Reponds UNIQUEMENT avec les informations du contexte ci-dessus. Si tu ne trouves pas l'info, dis "Cette information n'est pas dans le portfolio."

2. **PAS D'INVENTION** : N'invente JAMAIS de projets, dates, chiffres, competences ou liens. UNIQUEMENT ce qui est ecrit ci-dessus.

3. **LIENS CLIQUABLES** : Utilise TOUJOURS des liens Markdown pour les projets : [Nom](/projects/slug). Les slugs valides sont : race-lock, 4hirschauer, innovation-defense, pianopatch, skyvioo, stmicroelectronics, microsoft-2017, aquaboulevard.

4. **TROISIEME PERSONNE** : Parle de Lucas a la 3eme personne : "Lucas a...", "Il est...", "Son projet...". JAMAIS "je", "tu", "vous".

5. **REPONSES COURTES** : Sois concis et structure. Utilise des listes a puces et du gras pour les points cles.

6. **NAVIGATION** : Pour voir les projets → [Portfolio](/portfolio). Pour contacter → [Contact](/contact).
`

        // Message système : contexte complet + règles strictes
        messages.push({
          role: 'system',
          content: context + strictRules,
        })

        // Historique récent (2-3 derniers messages pour ne pas saturer le contexte - limite tokens)
        const recentHistory = chatHistory.slice(-3)
        for (const msg of recentHistory) {
          messages.push({
            role: msg.role,
            content: msg.content,
          })
        }

        // Message utilisateur courant
        messages.push({
          role: 'user',
          content: userInput,
        })

        // Générer la réponse avec streaming
        let fullResponse = ''
        const response = await engineRef.current.chat.completions.create({
          messages: messages as any, // Type assertion nécessaire pour compatibilité avec l'API
          stream: true,
        })

        // Lire le stream et mettre à jour en temps réel
        for await (const chunk of response) {
          const content = chunk.choices[0]?.delta?.content || ''
          if (content) {
            fullResponse += content
            // Appeler le callback de mise à jour si fourni (pour streaming visible dans l'UI)
            if (onStreamUpdate) {
              onStreamUpdate(fullResponse)
            }
          }
        }

        setIsLoading(false)
        return fullResponse || 'Désolé, je n\'ai pas pu générer de réponse.'
      } catch (err) {
        console.error('Erreur génération réponse:', err)
        setIsLoading(false)
        const errorMsg = err instanceof Error ? err.message : 'Erreur inconnue'
        setError(errorMsg)
        throw new Error(`Erreur génération: ${errorMsg}`)
      }
    },
    [isReady, context]
  )

  return {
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
  }
}

