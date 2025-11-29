import { useRef, useState, useMemo, Suspense, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, OrbitControls } from '@react-three/drei'
import { useTranslation } from 'react-i18next'
import { 
  allNodes, 
  graphEdges, 
  getConnectedNodes,
  type GraphNode
} from '../data/neuralGraphData'
import * as THREE from 'three'

// Mapping des logos pour chaque projet/expérience
const getLogoPath = (slug?: string): string | null => {
  if (!slug) return null
  const logoMap: Record<string, string> = {
    'race-lock': '/images/Logos/Logo_R&L.avif',
    'skyvioo': '/images/Logos/Logo_Skyvioo.avif',
    'microsoft-2017': '/images/Logos/Logo_Microsoft.avif',
    '4hirschauer': '/images/Logos/Logo_4hirschauer-1.avif',
    'stmicroelectronics': '/images/Logos/Logo_STM.avif',
    'innovation-defense': '/images/Logos/Logo_Ministere_des_armees.avif',
    'pianopatch': '/images/Logos/Kistarter-PianoPatch.avif',
    'aquaboulevard': '/images/Logos/Logo_Aquaboulevard.avif',
    'triathlon': '/images/Logos/FFTRI_logo.png',
  }
  return logoMap[slug] || null
}

// Composant pour afficher un logo sur un mesh avec gestion d'erreur
function LogoMesh({ url, position, size, opacity }: { url: string; position: [number, number, number]; size: number; opacity: number }) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null)
  const [error, setError] = useState(false)
  const textureRef = useRef<THREE.Texture | null>(null)
  
  useEffect(() => {
    if (!url) return
    
    const loader = new THREE.TextureLoader()
    let cancelled = false
    
    loader.load(
      url,
      (loadedTexture) => {
        if (cancelled) {
          loadedTexture.dispose()
          return
        }
        loadedTexture.colorSpace = THREE.SRGBColorSpace
        textureRef.current = loadedTexture
        setTexture(loadedTexture)
        setError(false)
      },
      undefined,
      () => {
        if (!cancelled) {
          setError(true)
          setTexture(null)
          textureRef.current = null
        }
      }
    )
    
    return () => {
      cancelled = true
      if (textureRef.current) {
        textureRef.current.dispose()
        textureRef.current = null
      }
    }
  }, [url])
  
  if (error || !texture) return null

  return (
    <mesh position={position}>
      <planeGeometry args={[size, size * 0.8]} />
      <meshBasicMaterial 
        map={texture} 
        transparent 
        opacity={opacity}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}

// Couleurs Apple épurées
const COLORS = {
  background: '#ffffff',
  cardBg: '#ffffff',
  cardBorder: '#d1d5db',
  cardHover: '#f3f4f6',
  textPrimary: '#1f2937',
  textSecondary: '#6b7280',
  project: '#2563eb', // Bleu
  experience: '#059669', // Vert
  skill: '#dc2626', // Rouge
  edge: '#9ca3af',
  edgeHighlight: '#000000',
}

interface NodeCardProps {
  node: GraphNode
  position: [number, number, number]
  isHighlighted: boolean
  isDimmed: boolean
  onHover: (node: GraphNode | null) => void
  onClick: (node: GraphNode) => void
}

function NodeCard({ node, position, isHighlighted, isDimmed, onHover, onClick }: NodeCardProps) {
  const meshRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (!meshRef.current) return
    
    // Billboarding : toujours face à la caméra
    meshRef.current.quaternion.copy(state.camera.quaternion)
    
    // Animation au hover
    const targetScale = hovered ? 1.15 : isDimmed ? 0.9 : 1
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.15
    )
  })

  // Tailles optimisées
  const width = node.type === 'SKILL' ? 7 : 6
  const height = node.type === 'SKILL' ? 2.5 : 2

  // Couleurs selon type
  const getColor = () => {
    switch (node.type) {
      case 'PROJECT': return COLORS.project
      case 'EXPERIENCE': return COLORS.experience
      case 'SKILL': return COLORS.skill
      default: return COLORS.textPrimary
    }
  }

  const color = getColor()
  const opacity = isDimmed ? 0.3 : 1

  return (
    <group
      ref={meshRef}
      position={position}
      onPointerEnter={(e) => {
        e.stopPropagation()
        setHovered(true)
        onHover(node)
        document.body.style.cursor = 'pointer'
      }}
      onPointerLeave={(e) => {
        e.stopPropagation()
        setHovered(false)
        onHover(null)
        document.body.style.cursor = 'auto'
      }}
      onClick={(e) => {
        e.stopPropagation()
        onClick(node)
      }}
    >
      {/* Carte rectangulaire */}
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial
          color={hovered ? COLORS.cardHover : COLORS.cardBg}
          opacity={opacity}
          transparent
        />
      </mesh>

      {/* Bordure */}
      <lineSegments>
        <edgesGeometry
          attach="geometry"
          args={[new THREE.PlaneGeometry(width, height)]}
        />
        <lineBasicMaterial
          color={isHighlighted ? color : COLORS.cardBorder}
          linewidth={2}
          opacity={opacity}
          transparent
        />
      </lineSegments>

      {/* Logo pour projets et expériences */}
      {getLogoPath(node.slug) && (node.type === 'PROJECT' || node.type === 'EXPERIENCE') && (
        <Suspense fallback={null}>
          <LogoMesh
            url={getLogoPath(node.slug)!}
            position={[-width / 2 + 0.9, 0, 0.015]}
            size={0.9}
            opacity={opacity}
          />
        </Suspense>
      )}

      {/* Texte */}
      <Text
        position={[getLogoPath(node.slug) && (node.type === 'PROJECT' || node.type === 'EXPERIENCE') ? 0.6 : 0, 0, 0.01]}
        fontSize={0.6}
        color={color}
        anchorX="center"
        anchorY="middle"
        maxWidth={width - (getLogoPath(node.slug) && (node.type === 'PROJECT' || node.type === 'EXPERIENCE') ? 2.2 : 0.5)}
        textAlign="center"
        outlineWidth={0.05}
        outlineColor={COLORS.background}
        fillOpacity={opacity}
      >
        {node.label}
      </Text>

      {/* Badge type */}
      <Text
        position={[width / 2 - 0.8, height / 2 - 0.4, 0.01]}
        fontSize={0.3}
        color={COLORS.textSecondary}
        anchorX="center"
        anchorY="middle"
        fillOpacity={opacity * 0.7}
      >
        {node.type === 'PROJECT' ? 'Projet' : node.type === 'EXPERIENCE' ? 'Pro' : 'Skill'}
      </Text>
    </group>
  )
}

interface EdgeLineProps {
  start: [number, number, number]
  end: [number, number, number]
  isHighlighted: boolean
}

function EdgeLine({ start, end, isHighlighted }: EdgeLineProps) {
  const lineRef = useRef<THREE.Line | null>(null)
  const geometryRef = useRef<THREE.BufferGeometry | null>(null)
  const materialRef = useRef<THREE.LineBasicMaterial | null>(null)
  
  // Création unique des objets au montage
  useEffect(() => {
    geometryRef.current = new THREE.BufferGeometry()
    materialRef.current = new THREE.LineBasicMaterial({
      color: COLORS.edge,
      opacity: 0.3,
      transparent: true,
    })
    lineRef.current = new THREE.Line(geometryRef.current, materialRef.current)
    
    return () => {
      // Cleanup uniquement au démontage
      geometryRef.current?.dispose()
      materialRef.current?.dispose()
    }
  }, [])
  
  // Mise à jour des points et du matériau
  useEffect(() => {
    if (!geometryRef.current || !materialRef.current) return
    
    // Mise à jour des points
    const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)]
    geometryRef.current.setFromPoints(points)
    
    // Mise à jour du matériau
    materialRef.current.color.set(isHighlighted ? COLORS.edgeHighlight : COLORS.edge)
    materialRef.current.opacity = isHighlighted ? 0.9 : 0.3
  }, [start, end, isHighlighted])
  
  if (!lineRef.current) return null
  return <primitive object={lineRef.current} />
}

interface NeuralSceneProps {
  selectedNode: GraphNode | null
  setSelectedNode: (node: GraphNode | null) => void
}

function NeuralScene({ selectedNode, setSelectedNode }: NeuralSceneProps) {
  const [hoveredNode, setHoveredNode] = useState<GraphNode | null>(null)

  // Layout sphérique pour occuper tout l'espace
  const positions = useMemo(() => {
    const posMap = new Map<string, [number, number, number]>()
    
    // Fibonacci sphere pour distribution uniforme
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    
    allNodes.forEach((node, i) => {
      const y = 1 - (i / (allNodes.length - 1)) * 2
      const radius = Math.sqrt(1 - y * y)
      const theta = goldenAngle * i
      
      const scaleFactor = node.type === 'SKILL' ? 20 : node.type === 'PROJECT' ? 25 : 25
      
      const x = Math.cos(theta) * radius * scaleFactor
      const yPos = y * scaleFactor
      const z = Math.sin(theta) * radius * scaleFactor
      
      posMap.set(node.id, [x, yPos, z])
    })

    return posMap
  }, [])

  const highlightedNodes = useMemo(() => {
    if (!hoveredNode && !selectedNode) return []
    const node = selectedNode || hoveredNode
    if (!node) return []
    return [node.id, ...getConnectedNodes(node.id)]
  }, [hoveredNode, selectedNode])

  const handleNodeClick = (node: GraphNode) => {
    // Ouvrir un popup/modal pour tous les types de nœuds
    setSelectedNode(selectedNode?.id === node.id ? null : node)
  }

  return (
    <>
      {/* Arêtes */}
      {graphEdges.map((edge, i) => {
        const startPos = positions.get(edge.sourceId)
        const endPos = positions.get(edge.targetId)
        if (!startPos || !endPos) return null

        const isHighlighted =
          highlightedNodes.includes(edge.sourceId) &&
          highlightedNodes.includes(edge.targetId)

        return (
          <EdgeLine
            key={`edge-${i}`}
            start={startPos}
            end={endPos}
            isHighlighted={isHighlighted}
          />
        )
      })}

      {/* Nœuds */}
      {allNodes.map((node) => {
        const pos = positions.get(node.id)
        if (!pos) return null

        const isHighlighted = highlightedNodes.includes(node.id)
        const isDimmed = highlightedNodes.length > 0 && !isHighlighted

        return (
          <NodeCard
            key={node.id}
            node={node}
            position={pos}
            isHighlighted={isHighlighted}
            isDimmed={isDimmed}
            onHover={setHoveredNode}
            onClick={handleNodeClick}
          />
        )
      })}
    </>
  )
}

export default function NeuralMap() {
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null)
  const [canvasKey, setCanvasKey] = useState(0)
  const navigate = useNavigate()
  const location = useLocation()
  const { t } = useTranslation('common')

  useEffect(() => {
    // Forcer le remontage du Canvas à chaque visite
    setCanvasKey(prev => prev + 1)
  }, [location.pathname])

  const connectedProjects = useMemo(() => {
    if (!selectedNode) return []
    const connectedIds = getConnectedNodes(selectedNode.id)
    return allNodes.filter(
      (n) => connectedIds.includes(n.id) && (n.type === 'PROJECT' || n.type === 'EXPERIENCE')
    )
  }, [selectedNode])

  return (
    <div className="relative w-full h-screen bg-white">
      {/* Bouton Retour */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-8 left-8 z-20 pointer-events-auto"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-xl shadow-lg border border-slate-200 hover:bg-slate-50 transition-all text-black font-semibold"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
          {t('neuralMap.back')}
        </Link>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-24 left-0 right-0 z-10 pointer-events-none"
      >
        <div className="container max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-black mb-2">
            {t('neuralMap.title')}
          </h1>
          <p className="text-sm text-slate-600">
            {t('neuralMap.subtitle')}
          </p>
        </div>
      </motion.div>

      {/* Légende */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-32 left-8 z-10 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 p-4 space-y-2"
      >
        <div className="text-xs font-semibold text-slate-900 mb-3">
          {t('neuralMap.legend.title')}
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border-2" style={{ borderColor: COLORS.project }} />
          <span className="text-xs text-slate-700">
            {t('neuralMap.legend.projects')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border-2" style={{ borderColor: COLORS.experience }} />
          <span className="text-xs text-slate-700">
            {t('neuralMap.legend.experiences')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border-2" style={{ borderColor: COLORS.skill }} />
          <span className="text-xs text-slate-700">
            {t('neuralMap.legend.skills')}
          </span>
        </div>
      </motion.div>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-32 right-8 z-10 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 p-4 space-y-2 max-w-xs"
      >
        <div className="text-xs font-semibold text-slate-900 mb-2">
          {t('neuralMap.navigation.title')}
        </div>
        <div className="text-xs text-slate-600 space-y-1">
          <p>{t('neuralMap.navigation.rotate')}</p>
          <p>{t('neuralMap.navigation.zoom')}</p>
          <p>{t('neuralMap.navigation.clickProject')}</p>
          <p>{t('neuralMap.navigation.clickSkill')}</p>
        </div>
      </motion.div>

      {/* Canvas 3D */}
      <Canvas
        key={`neural-map-canvas-${canvasKey}`}
        camera={{ 
          position: [0, 0, 60], 
          fov: 60,
          near: 0.1,
          far: 500
        }}
        style={{ width: '100%', height: '100%' }}
        gl={{ 
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          stencil: false,
          depth: true
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(COLORS.background, 1)
          gl.shadowMap.enabled = false
        }}
      >
        <color attach="background" args={[COLORS.background]} />
        <ambientLight intensity={1.2} />
        <directionalLight position={[30, 30, 20]} intensity={0.8} />
        <pointLight position={[-30, -30, -20]} intensity={0.5} color="#60a5fa" />
        <Suspense fallback={null}>
          <NeuralScene selectedNode={selectedNode} setSelectedNode={setSelectedNode} />
        </Suspense>
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={30}
          maxDistance={100}
          autoRotate={false}
          enableDamping
          dampingFactor={0.05}
          rotateSpeed={0.6}
          makeDefault
        />
      </Canvas>

      {/* Panel compétence sélectionnée */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className="absolute top-32 right-8 bottom-8 w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 z-20 overflow-y-auto"
          >
            <button
              onClick={() => setSelectedNode(null)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
            >
              <span className="text-xl text-slate-600">×</span>
            </button>

            <div className="space-y-4">
              <div>
                <div
                  className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-3"
                  style={{
                    backgroundColor: `${COLORS.skill}15`,
                    color: COLORS.skill,
                  }}
                >
                  {t('neuralMap.panel.skillBadge')}
                </div>
                <h2 className="text-2xl font-bold text-black mb-2">
                  {selectedNode.label}
                </h2>
                {selectedNode.descriptionShort && (
                  <p className="text-sm text-slate-600">
                    {selectedNode.descriptionShort}
                  </p>
                )}

                {/* Lien vers la page complète pour les projets et expériences */}
                {(selectedNode.type === 'PROJECT' || selectedNode.type === 'EXPERIENCE') && selectedNode.slug && (
                  <div className="mt-4">
                    <button
                      onClick={() => navigate(`/projects/${selectedNode.slug}`)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-navy-900 text-white text-sm rounded-lg font-medium hover:bg-navy-800 transition-colors"
                    >
                      {t('neuralMap.panel.viewFull')}
                      <span className="text-xs">→</span>
                    </button>
                  </div>
                )}
              </div>

              {connectedProjects.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">
                    {t('neuralMap.panel.usedIn', {
                      count: connectedProjects.length,
                      suffix:
                        connectedProjects.length > 1
                          ? t('neuralMap.panel.usedInSuffixPlural')
                          : '',
                    })}
                  </h3>
                  <div className="space-y-2">
                    {connectedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        onClick={() => {
                          if (proj.slug) {
                            navigate(`/projects/${proj.slug}`)
                          }
                        }}
                        className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="font-medium text-black text-sm mb-1">
                              {proj.label}
                            </div>
                            {proj.descriptionShort && (
                              <div className="text-xs text-slate-600">
                                {proj.descriptionShort}
                              </div>
                            )}
                          </div>
                          <div className="flex-shrink-0">
                            <div className="w-2 h-2 rounded-full" style={{
                              backgroundColor: proj.type === 'PROJECT' ? COLORS.project : COLORS.experience
                            }} />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
