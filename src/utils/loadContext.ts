/**
 * Charge le contexte depuis contextLLM.md et le formate comme prompt système
 */
export async function loadContext(): Promise<string> {
  try {
    const response = await fetch('/contextLLM.md')
    if (!response.ok) {
      throw new Error(`Erreur chargement contexte: ${response.status}`)
    }
    const contextText = await response.text()
    return contextText
  } catch (error) {
    console.error('Erreur lors du chargement du contexte:', error)
    // Fallback avec contexte minimal
    return `Tu es l'agent IA personnel de Lucas Hirschauer. Tu réponds aux questions sur son parcours, ses projets et ses compétences. TU PARLES TOUJOURS A LA TROISIEME PERSONNE : "Lucas a fait...", "Il est...", "Il a développé...". Réponds en français, clairement et de manière pertinente. Formate en Markdown.`
  }
}

/**
 * Formate le contexte et la question en prompt système pour le LLM
 * (Fonction conservée pour compatibilité, mais on utilise directement le contexte comme message système)
 */
export function formatSystemPrompt(context: string, userQuestion: string): string {
  return `${context}\n\nQuestion: ${userQuestion}\n\nRéponds en français, à la troisième personne, en format Markdown.`
}

