import type { SpeedProfile } from './modelConfig'

export interface SpeedTestResult {
  speedMbps: number
  profile: SpeedProfile
  testDuration: number
}

// Vitesse de référence pour les estimations (300 Mbps)
export const REFERENCE_SPEED_MBPS = 300

/**
 * Formate le profil de connexion en texte lisible
 */
export function formatSpeedProfile(profile: SpeedProfile): string {
  switch (profile) {
    case 'slow':
      return 'Connexion lente'
    case 'standard':
      return 'Connexion standard'
    case 'fast':
      return 'Connexion rapide'
  }
}

/**
 * Estime le temps de téléchargement d'un modèle à 300 Mbps
 */
export function estimateDownloadTime(sizeMB: number): string {
  // 300 Mbps = 37.5 Mo/s
  const speedMBps = REFERENCE_SPEED_MBPS / 8
  const seconds = Math.ceil(sizeMB / speedMBps)

  if (seconds < 60) {
    return `~${seconds}s`
  }

  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  if (remainingSeconds === 0) {
    return `~${minutes}min`
  }

  return `~${minutes}min ${remainingSeconds}s`
}

// Fonction vide pour compatibilité (speedtest retiré)
export async function runSpeedTest(
  onProgress?: (message: string) => void
): Promise<SpeedTestResult> {
  onProgress?.('Estimation basée sur 300 Mbps')
  return {
    speedMbps: REFERENCE_SPEED_MBPS,
    profile: 'standard',
    testDuration: 0,
  }
}

export function getQuickSpeedEstimate(): SpeedTestResult {
  return {
    speedMbps: REFERENCE_SPEED_MBPS,
    profile: 'standard',
    testDuration: 0,
  }
}
