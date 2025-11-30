export interface ModelConfig {
  id: string
  mlcId: string
  name: string
  sizeMB: number // Taille réelle en Mo
  sizeLabel: string // Affichage
  estimatedSeconds: number // Temps estimé à 300 Mbps
  device: 'mobile' | 'desktop'
  level: 'fast' | 'standard' | 'expert'
  default?: boolean
  description: string
}

export type SpeedProfile = 'slow' | 'standard' | 'fast'
export type DeviceType = 'mobile' | 'desktop'

// 6 modèles : 3 PC + 3 Mobile
// Tailles réelles basées sur quantification q4f16_1 (4-bit float16)
// - 1B params ≈ 700 Mo
// - 3B params ≈ 1.8 Go
// - 3.8B (Phi-3.5) ≈ 2.3 Go
export const MODELS: ModelConfig[] = [
  // ==========================================
  // PC (3 modèles)
  // ==========================================
  {
    id: 'pc-fast',
    mlcId: 'Llama-3.2-1B-Instruct-q4f16_1-MLC',
    name: 'Llama 3.2 1B Instruct',
    sizeMB: 700,
    sizeLabel: '700 Mo',
    estimatedSeconds: 19, // 700 / 37.5 Mo/s
    device: 'desktop',
    level: 'fast',
    default: true,
    description: 'Rapide et pertinent. Bonnes réponses pour questions simples.',
  },
  {
    id: 'pc-standard',
    mlcId: 'Llama-3.2-3B-Instruct-q4f16_1-MLC',
    name: 'Llama 3.2 3B Instruct',
    sizeMB: 1800,
    sizeLabel: '1.8 Go',
    estimatedSeconds: 48, // 1800 / 37.5 Mo/s
    device: 'desktop',
    level: 'standard',
    description: 'Excellent équilibre. Réponses détaillées et cohérentes.',
  },
  {
    id: 'pc-expert',
    mlcId: 'Phi-3.5-mini-instruct-q4f16_1-MLC',
    name: 'Phi 3.5 Mini Instruct (3.8B)',
    sizeMB: 2300,
    sizeLabel: '2.3 Go',
    estimatedSeconds: 62, // 2300 / 37.5 Mo/s
    device: 'desktop',
    level: 'expert',
    description: 'Qualité maximale. Analyses approfondies et synthèses complètes.',
  },

  // ==========================================
  // MOBILE (3 modèles - mêmes modèles, optimisés mobile)
  // ==========================================
  {
    id: 'mobile-fast',
    mlcId: 'Llama-3.2-1B-Instruct-q4f16_1-MLC',
    name: 'Llama 3.2 1B Instruct',
    sizeMB: 700,
    sizeLabel: '700 Mo',
    estimatedSeconds: 19,
    device: 'mobile',
    level: 'fast',
    default: true,
    description: 'Rapide sur mobile. Réponses pertinentes et concises.',
  },
  {
    id: 'mobile-standard',
    mlcId: 'Llama-3.2-3B-Instruct-q4f16_1-MLC',
    name: 'Llama 3.2 3B Instruct',
    sizeMB: 1800,
    sizeLabel: '1.8 Go',
    estimatedSeconds: 48,
    device: 'mobile',
    level: 'standard',
    description: 'Meilleure qualité mobile. Nécessite bonne connexion.',
  },
  {
    id: 'mobile-expert',
    mlcId: 'Phi-3.5-mini-instruct-q4f16_1-MLC',
    name: 'Phi 3.5 Mini Instruct (3.8B)',
    sizeMB: 2300,
    sizeLabel: '2.3 Go',
    estimatedSeconds: 62,
    device: 'mobile',
    level: 'expert',
    description: 'Maximum qualité. Long à charger mais réponses excellentes.',
  },
]

/**
 * Détecte le type d'appareil
 */
export function detectDeviceType(): DeviceType {
  const userAgent = navigator.userAgent.toLowerCase()
  const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile/i.test(userAgent)
  return isMobile ? 'mobile' : 'desktop'
}

/**
 * Retourne les 3 modèles recommandés selon device
 */
export function getModelsForProfile(
  device: DeviceType,
  _speedProfile: SpeedProfile
): { fast: ModelConfig; standard: ModelConfig; expert: ModelConfig } {
  const availableModels = MODELS.filter((m) => m.device === device)

  const fast = availableModels.find((m) => m.level === 'fast') || MODELS[0]
  const standard = availableModels.find((m) => m.level === 'standard') || MODELS[1]
  const expert = availableModels.find((m) => m.level === 'expert') || MODELS[2]

  return { fast, standard, expert }
}

/**
 * Formate le temps en texte lisible
 */
export function formatTime(seconds: number): string {
  if (seconds < 60) {
    return `~${seconds}s`
  }
  const minutes = Math.floor(seconds / 60)
  const secs = seconds % 60
  return secs > 0 ? `~${minutes}min ${secs}s` : `~${minutes}min`
}

/**
 * Retourne le modèle par défaut selon le device
 */
export function getDefaultModel(): ModelConfig {
  const device = detectDeviceType()
  const defaultModel = MODELS.find((m) => m.device === device && m.level === 'fast')
  return defaultModel || MODELS.find((m) => m.default) || MODELS[0]
}

/**
 * Retourne tous les modèles pour un device donné
 */
export function getAllModelsForDevice(device: DeviceType): ModelConfig[] {
  return MODELS.filter((m) => m.device === device)
}
