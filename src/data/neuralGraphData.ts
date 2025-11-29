export type NodeType = 'PROJECT' | 'EXPERIENCE' | 'SKILL'

export interface GraphNode {
  id: string
  label: string
  type: NodeType
  slug?: string
  descriptionShort?: string
  descriptionLong?: string
  position?: { x: number; y: number; z: number } // Position calculée ou manuelle
}

export interface GraphEdge {
  sourceId: string
  targetId: string
}

// Compétences (SKILLS) - au centre du réseau
export const skillNodes: GraphNode[] = [
  { id: 'skill-ia', label: 'IA & LLMs', type: 'SKILL', descriptionShort: 'Intelligence artificielle, modèles locaux, agents IA' },
  { id: 'skill-automation', label: 'Automatisation & n8n', type: 'SKILL', descriptionShort: 'Workflows, pipelines automatisés, no-code' },
  { id: 'skill-supabase', label: 'Supabase & SQL', type: 'SKILL', descriptionShort: 'Bases de données, auth, API backend' },
  { id: 'skill-threejs', label: 'Three.js & Web 3D', type: 'SKILL', descriptionShort: 'Rendu 3D web, visualisations interactives' },
  { id: 'skill-cad', label: 'Prototypage 3D & CAO', type: 'SKILL', descriptionShort: 'SolidWorks, Fusion 360, modélisation' },
  { id: 'skill-3dprint', label: 'Impression 3D & Fabrication', type: 'SKILL', descriptionShort: 'FDM, SLA, CNC, multi-matériaux' },
  { id: 'skill-iot', label: 'IoT & Mécatronique', type: 'SKILL', descriptionShort: 'ESP32, capteurs, systèmes embarqués' },
  { id: 'skill-rd', label: 'R&D & Innovation', type: 'SKILL', descriptionShort: 'Design thinking, prototypage rapide, tests' },
  { id: 'skill-web', label: 'Dev Web (HTML/Tailwind/React)', type: 'SKILL', descriptionShort: 'Interfaces modernes, responsive design' },
  { id: 'skill-devops', label: 'Cloud & Docker', type: 'SKILL', descriptionShort: 'Containers, déploiement, infrastructure' },
  { id: 'skill-crisis', label: 'Gestion de crise & responsabilité', type: 'SKILL', descriptionShort: 'Gestion du stress, protocoles stricts, décisions sous pression' },
  { id: 'skill-discipline', label: 'Discipline & Endurance', type: 'SKILL', descriptionShort: 'Rigueur quotidienne, constance, résilience, gestion effort long terme' },
  { id: 'skill-leadership', label: 'Leadership & Transmission', type: 'SKILL', descriptionShort: 'Coaching, pédagogie, communication, structuration' },
  { id: 'skill-performance', label: 'Performance & Organisation', type: 'SKILL', descriptionShort: 'Planification long terme, optimisation, analyse performances' },
]

// Projets personnels (PROJECT)
export const projectNodes: GraphNode[] = [
  {
    id: 'proj-racelock',
    label: 'Race&Lock',
    type: 'PROJECT',
    slug: 'race-lock',
    descriptionShort: 'Antivol vélo breveté',
    descriptionLong: 'Co-inventeur d\'un antivol prolongateur compatible U. Modélisation 3D, tests mécaniques, sourcing fournisseurs, pré-série, dépôt de brevet. Présenté au salon Vélo in Paris, finaliste Moovjee 2023, cité par Frandroid.',
  },
  {
    id: 'proj-4hirschauer',
    label: 'Plateforme 4hirschauer',
    type: 'PROJECT',
    slug: '4hirschauer',
    descriptionShort: 'Plateforme SaaS de réservation',
    descriptionLong: 'Plateforme complète de gestion locative : Supabase appliqué dans le futur (DB, auth), n8n (pricing dynamique, emails), interface Tailwind, déploiement Hostinger. En production pour un business locatif réel.',
  },
  {
    id: 'proj-24h',
    label: '24H Innovation Défense',
    type: 'PROJECT',
    slug: 'innovation-defense',
    descriptionShort: 'Tente modulaire prototypée en 24h',
    descriptionLong: 'Prototypage fonctionnel en 24h d\'une tente modulaire isolante et transportable pour le Ministère des Armées et Forces Spéciales. Modélisation 3D, impression 3D, assemblage, tests, présentation finale.',
  },
  {
    id: 'proj-pianopatch',
    label: 'PianoPatch',
    type: 'PROJECT',
    slug: 'pianopatch',
    descriptionShort: 'Produit cuir recyclé - Kickstarter',
    descriptionLong: 'Conception, design, prototypage d\'un produit en cuir recyclé. Étude de marché, stratégie Kickstarter, branding, campagne. Démarche éco-conception et innovation responsable.',
  },
]

// Expériences professionnelles (EXPERIENCE)
export const experienceNodes: GraphNode[] = [
  {
    id: 'exp-microsoft',
    label: 'Stage Microsoft France',
    type: 'EXPERIENCE',
    slug: 'microsoft-2017',
    descriptionShort: 'Découverte professionnelle - Microsoft France 2017',
    descriptionLong: 'Premier contact avec l\'innovation technologique : IA, HoloLens, Power BI, cybersécurité. Cette semaine a défini mon orientation vers l\'ingénierie et l\'innovation.',
  },
  {
    id: 'exp-skyvioo',
    label: 'CRM Skyvioo',
    type: 'EXPERIENCE',
    slug: 'skyvioo',
    descriptionShort: 'Ingénieur Automatisation & CRM - Skyvioo Paris',
    descriptionLong: 'Conception d\'un CRM complet pour qualifier les prospects en apprenants. Workflows n8n (conversion, relances, suivis), templates emails HTML, intégrations multi-outils. En production chez Skyvioo, gain de 15h/semaine.',
  },
  {
    id: 'exp-stmicro',
    label: 'STMicroelectronics IoT',
    type: 'EXPERIENCE',
    slug: 'stmicroelectronics',
    descriptionShort: 'IoT & Software Developer - Malta Industry 4.0',
    descriptionLong: 'Projets mécatroniques et IoT pour l\'équipe Industry 4.0. Conception de stations de recharge connectées, tablettes nominatives, montres de suivi. Tests en environnement industriel international.',
  },
  {
    id: 'exp-aquaboulevard',
    label: 'Sauveteur Aquatique Aquaboulevard',
    type: 'EXPERIENCE',
    slug: 'aquaboulevard',
    descriptionShort: 'BNSSA - Aquaboulevard de Paris',
    descriptionLong: 'Sauveteur aquatique à l\'Aquaboulevard de Paris, l\'un des complexes aquatiques les plus fréquentés de France. Responsable de la sécurité de centaines de personnes par jour. Gestion de situations d\'urgence, application rigoureuse des protocoles PSE1 et BNSSA. Expérience en conditions extrêmes (canicule, affluence record).',
  },
  {
    id: 'exp-triathlon',
    label: 'Triathlon',
    type: 'EXPERIENCE',
    slug: 'triathlon',
    descriptionShort: 'Championnat de France UNSS Top 5 — Coaching — Discipline',
    descriptionLong: 'Parcours triathlon complet : natation compétitive (4 podiums), équipe compétitive, stages intensifs, Championnat de France UNSS (Top 5), coaching jeunesse, classe triathlon Lycée Michelet. Discipline, rigueur, endurance, transmission.',
  },
]

// Définition des liens (edges)
export const graphEdges: GraphEdge[] = [
  // Race&Lock
  { sourceId: 'proj-racelock', targetId: 'skill-cad' },
  { sourceId: 'proj-racelock', targetId: 'skill-3dprint' },
  { sourceId: 'proj-racelock', targetId: 'skill-rd' },
  
  // 4hirschauer
  { sourceId: 'proj-4hirschauer', targetId: 'skill-supabase' },
  { sourceId: 'proj-4hirschauer', targetId: 'skill-automation' },
  { sourceId: 'proj-4hirschauer', targetId: 'skill-web' },
  { sourceId: 'proj-4hirschauer', targetId: 'skill-devops' },
  
  // 24H Innovation Défense
  { sourceId: 'proj-24h', targetId: 'skill-cad' },
  { sourceId: 'proj-24h', targetId: 'skill-3dprint' },
  { sourceId: 'proj-24h', targetId: 'skill-rd' },
  
  // PianoPatch
  { sourceId: 'proj-pianopatch', targetId: 'skill-cad' },
  { sourceId: 'proj-pianopatch', targetId: 'skill-rd' },
  
  // Microsoft 2017 (première expérience)
  { sourceId: 'exp-microsoft', targetId: 'skill-ia' },
  { sourceId: 'exp-microsoft', targetId: 'skill-threejs' },
  { sourceId: 'exp-microsoft', targetId: 'skill-rd' },
  
  // Skyvioo (expérience)
  { sourceId: 'exp-skyvioo', targetId: 'skill-automation' },
  { sourceId: 'exp-skyvioo', targetId: 'skill-supabase' },
  { sourceId: 'exp-skyvioo', targetId: 'skill-web' },
  
  // STMicroelectronics (expérience)
  { sourceId: 'exp-stmicro', targetId: 'skill-iot' },
  { sourceId: 'exp-stmicro', targetId: 'skill-cad' },
  { sourceId: 'exp-stmicro', targetId: 'skill-3dprint' },
  { sourceId: 'exp-stmicro', targetId: 'skill-rd' },
  
  // Aquaboulevard (expérience)
  { sourceId: 'exp-aquaboulevard', targetId: 'skill-crisis' },
  { sourceId: 'exp-aquaboulevard', targetId: 'skill-rd' },
  
  // Triathlon (expérience centrale)
  { sourceId: 'exp-triathlon', targetId: 'skill-discipline' },
  { sourceId: 'exp-triathlon', targetId: 'skill-performance' },
  { sourceId: 'exp-triathlon', targetId: 'skill-leadership' },
  { sourceId: 'exp-triathlon', targetId: 'skill-crisis' },
]

// Tous les noeuds combinés
export const allNodes: GraphNode[] = [
  ...skillNodes,
  ...projectNodes,
  ...experienceNodes,
]

// Fonction pour récupérer les noeuds connectés à un noeud donné
export function getConnectedNodes(nodeId: string): string[] {
  return graphEdges
    .filter(edge => edge.sourceId === nodeId || edge.targetId === nodeId)
    .map(edge => edge.sourceId === nodeId ? edge.targetId : edge.sourceId)
}

// Couleurs par type de noeud
export const nodeColors: Record<NodeType, string> = {
  PROJECT: '#4F7FF0',    // Bleu électrique
  EXPERIENCE: '#00D4AA', // Vert/cyan
  SKILL: '#FF6B9D',      // Rose/magenta
}

