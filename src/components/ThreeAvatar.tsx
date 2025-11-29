import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, useGLTF } from '@react-three/drei'
import { Suspense, useEffect, useRef, useState } from 'react'
import type { Group } from 'three'

const MODEL_URL = '/models/Model-Lucas-Casual.glb'
useGLTF.preload(MODEL_URL)

const pointer = { x: 0, y: 0 }

interface AvatarModelProps {
  scale: number
  positionY: number
}

function AvatarModel({ scale, positionY }: AvatarModelProps) {
  const group = useRef<Group | null>(null)
  const gltf = useGLTF(MODEL_URL)

  // Le modèle oriente sa pose en fonction de la position de la souris
  useFrame((_, delta) => {
    if (group.current) {
      const targetYaw = pointer.x * 0.6 // rotation autour de l'axe Y
      const targetPitch = pointer.y * 0.3 // inclinaison : souris haut = tête haut, souris bas = tête bas

      group.current.rotation.y += (targetYaw - group.current.rotation.y) * 4 * delta
      group.current.rotation.x += (targetPitch - group.current.rotation.x) * 4 * delta
    }
  })

  return (
    <group ref={group} position={[0, positionY, 0]} scale={scale}>
      <primitive object={gltf.scene} />
    </group>
  )
}

export default function ThreeAvatar() {
  const containerRef = useRef<HTMLDivElement>(null)
  // State pour les dimensions de la fenêtre et du conteneur
  const [dimensions, setDimensions] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1920,
    height: typeof window !== 'undefined' ? window.innerHeight : 1080,
    containerHeight: 0, // Hauteur réelle du conteneur
  })

  // Calcul dynamique du scale basé sur l'espace réel disponible
  const calculateScale = () => {
    const { containerHeight, height, width } = dimensions
    // Utiliser la hauteur du conteneur si disponible, sinon estimer
    const availableHeight = containerHeight > 0 ? containerHeight : height * 0.5
    
    // Sur mobile, utiliser la largeur pour un meilleur ajustement
    const isMobile = width < 1024
    const baseHeight = isMobile ? 500 : 500 // Hauteur de référence
    const scaleMultiplier = isMobile ? 1.15 : 1.05 // Légèrement réduit pour éviter le décalage
    
    // Scale optimisé pour remplir l'espace sans dépasser
    const scale = Math.min(
      Math.max(availableHeight / baseHeight * scaleMultiplier, isMobile ? 0.95 : 0.9), 
      isMobile ? 1.4 : 1.8
    )
    return scale
  }

  // Calcul de la position Y du modèle pour centrage vertical
  const calculateModelY = () => {
    const { containerHeight, height } = dimensions
    // Utiliser la même logique que calculateScale pour la cohérence
    const availableHeight = containerHeight > 0 ? containerHeight : height * 0.5
    
    // Centrer verticalement : ajuster selon la hauteur disponible
    // Ajustement pour mieux cadrer le modèle complet
    const baseY = -1.2
    const adjustment = (availableHeight - 500) * 0.0005
    return baseY - adjustment
  }

  // Calcul de la position Z de la caméra
  const calculateCameraZ = () => {
    const { containerHeight, height, width } = dimensions
    // Utiliser la même logique que calculateScale pour la cohérence
    const availableHeight = containerHeight > 0 ? containerHeight : height * 0.5
    const isMobile = width < 1024
    
    // S'éloigner davantage pour voir tout le modèle, y compris la tête
    // Sur mobile, s'éloigner un peu plus pour mieux voir le modèle complet
    const baseZ = isMobile ? 4.8 : 4.5
    const baseHeight = 500
    const adjustment = (availableHeight - baseHeight) * 0.001
    return Math.max(baseZ - adjustment, isMobile ? 4.3 : 4.0)
  }

  // Calcul de la position Y de la caméra pour mieux centrer
  const calculateCameraY = () => {
    const { containerHeight, height, width } = dimensions
    // Utiliser la même logique que calculateScale pour la cohérence
    const availableHeight = containerHeight > 0 ? containerHeight : height * 0.5
    const isMobile = width < 1024
    
    // Ajuster la hauteur de la caméra pour mieux centrer verticalement
    // Sur mobile, centrer légèrement plus bas pour mieux voir le modèle
    const baseY = isMobile ? 0.4 : 0.5
    const baseHeight = 500
    const adjustment = (availableHeight - baseHeight) * 0.0003
    return baseY + adjustment
  }

  const scale = calculateScale()
  const cameraZ = calculateCameraZ()
  const cameraY = calculateCameraY()
  const modelY = calculateModelY()

  // Suivi de la souris / du doigt pour orienter la statue
  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const { innerWidth, innerHeight } = window
      pointer.x = (event.clientX / innerWidth) * 2 - 1
      pointer.y = (event.clientY / innerHeight) * 2 - 1
    }

    window.addEventListener('pointermove', handlePointerMove)
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  // Listener pour le redimensionnement avec mesure du conteneur
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setDimensions({
          width: window.innerWidth,
          height: window.innerHeight,
          containerHeight: rect.height,
        })
      } else {
        setDimensions({
          width: window.innerWidth,
          height: window.innerHeight,
          containerHeight: 0,
        })
      }
    }

    window.addEventListener('resize', handleResize)
    
    // Utiliser ResizeObserver pour détecter les changements de taille du conteneur
    const resizeObserver = new ResizeObserver(handleResize)
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }
    
    // Initialiser avec les dimensions actuelles
    handleResize()

    return () => {
      window.removeEventListener('resize', handleResize)
      resizeObserver.disconnect()
    }
  }, [])

  return (
    <div ref={containerRef} className="w-full h-full relative">
      <Canvas
        key={`canvas-${dimensions.width}-${dimensions.height}-${dimensions.containerHeight}`}
        camera={{ position: [0, cameraY, cameraZ], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        shadows
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.6} />
          <directionalLight
            position={[6, 8, 4]}
            intensity={1.3}
            castShadow
            shadow-mapSize={[2048, 2048]}
          />
          <pointLight position={[-6, 2, -4]} color="#4F7FF0" intensity={0.5} />
          <pointLight position={[0, -4, 0]} intensity={0.4} />

          {/* Modèle avec scale et position Y dynamiques */}
          <AvatarModel scale={scale} positionY={modelY} />

          {/* Ombres de contact */}
          <ContactShadows
            opacity={0.55}
            scale={8}
            blur={2.2}
            far={8}
            resolution={256}
            color="#0A1A2F"
          />

          {/* Environnement studio */}
          <Environment preset="studio" />

          {/* Contrôles désactivés pour page Home */}
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableRotate={false}
            minDistance={2.5}
            maxDistance={6}
            maxPolarAngle={Math.PI / 2.1}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}

