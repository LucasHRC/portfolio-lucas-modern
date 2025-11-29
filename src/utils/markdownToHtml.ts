/**
 * Convertit le markdown en HTML pour le rendu dans React
 * - **texte** → <strong class="text-navy-900">texte</strong>
 * - *texte* → <em>texte</em>
 */
export function markdownToHtml(text: string): string {
  if (!text) return ''

  let html = text

  // Convertir **texte** en <strong class="text-navy-900">texte</strong>
  // Utiliser une regex non-greedy pour gérer plusieurs occurrences
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="text-navy-900">$1</strong>')

  // Convertir *texte* en <em>texte</em>
  // On convertit d'abord les **, puis les * restants qui ne sont pas dans des balises HTML
  // Utiliser une approche compatible : convertir les * qui ne sont pas précédés ou suivis d'un *
  // Éviter de convertir les * qui sont dans des balises HTML déjà créées
  html = html.replace(/(?<!\*)\*([^*<]+?)\*(?!\*)/g, '<em>$1</em>')

  return html
}

