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
    // Utiliser la hauteur du conteneur si disponible (maintenant fixe grâce au changement dans Home.tsx)
    const availableHeight = containerHeight > 0 ? containerHeight : height * 0.5
    
    // Sur mobile, utiliser la largeur pour un meilleur ajustement
    const isMobile = width < 1024
    const baseHeight = isMobile ? 500 : 700 // Hauteur de référence ajustée pour desktop (70vh)
    const scaleMultiplier = isMobile ? 1.4 : 1.8 // Desktop : scale réduit pour voir le modèle en entier
    
    // Scale optimisé pour remplir l'espace sans dépasser et voir le modèle complet
    const scale = Math.min(
      Math.max(availableHeight / baseHeight * scaleMultiplier, isMobile ? 1.0 : 1.0), 
      isMobile ? 1.6 : 2.5 // Limite réduite pour éviter que le modèle soit trop grand
    )
    return scale
  }

  // Calcul de la position Y du modèle pour alignement précis avec le bloc texte
  const calculateModelY = () => {
    const { containerHeight, height, width } = dimensions
    // Utiliser la hauteur du conteneur (maintenant fixe)
    const availableHeight = containerHeight > 0 ? containerHeight : height * 0.5
    const isMobile = width < 1024
    
    // Alignement précis : le haut du modèle doit être au niveau du sous-titre "Ingénieur Innovation & R&D"
    // Les pieds doivent être EN BAS des boutons CTA
    // Avec une hauteur fixe, on peut calculer plus précisément
    const baseY = isMobile ? -1.6 : -1.5 // Position ajustée pour desktop avec hauteur fixe
    // Ajustement dynamique basé sur la hauteur disponible (70vh sur desktop)
    const heightAdjustment = (availableHeight - (isMobile ? 500 : 700)) * 0.001
    // Ajustement pour aligner les pieds avec les boutons
    const buttonAlignmentOffset = isMobile ? 0 : -0.2 // Offset réduit car le scale est aussi réduit
    return baseY - heightAdjustment + buttonAlignmentOffset
  }

  // Calcul de la position Z de la caméra pour un cadrage optimal
  const calculateCameraZ = () => {
    const { containerHeight, height, width } = dimensions
    // Utiliser la hauteur du conteneur (maintenant fixe)
    const availableHeight = containerHeight > 0 ? containerHeight : height * 0.5
    const isMobile = width < 1024
    
    // La caméra doit être à une distance qui permet de voir le modèle COMPLET
    // de la tête aux pieds, sans coupure
    // Distance optimale pour cadrer le modèle entier dans le conteneur
    const baseZ = isMobile ? 5.2 : 6.5 // Distance ajustée pour voir le modèle complet
    const baseHeight = isMobile ? 500 : 700
    // Ajustement dynamique basé sur la hauteur disponible
    const adjustment = (availableHeight - baseHeight) * 0.0008
    // Limites pour éviter que la caméra soit trop proche ou trop loin
    return Math.max(baseZ - adjustment, isMobile ? 4.8 : 6.0)
  }

  // Calcul de la position Y de la caméra pour cadrer le modèle correctement
  const calculateCameraY = () => {
    const { containerHeight, height, width } = dimensions
    // Utiliser la hauteur du conteneur (maintenant fixe)
    const availableHeight = containerHeight > 0 ? containerHeight : height * 0.5
    const isMobile = width < 1024
    
    // La caméra doit être positionnée pour cadrer le modèle COMPLET
    // - Le haut du modèle (tête) doit être visible et aligné avec le sous-titre
    // - Les pieds doivent être ENTIÈREMENT visibles et alignés avec les boutons CTA
    // Position centrée pour voir le modèle en entier
    const baseY = isMobile ? 0.05 : 0.0 // Position centrée pour voir le modèle complet
    const baseHeight = isMobile ? 500 : 700
    // Ajustement dynamique pour s'adapter à la hauteur du conteneur
    const adjustment = (availableHeight - baseHeight) * 0.0003
    // Offset pour centrer verticalement le modèle dans le conteneur
    const framingOffset = isMobile ? 0 : -0.05 // Offset léger pour mieux centrer
    return baseY + adjustment + framingOffset
  }

  const scale = calculateScale()
  const cameraZ = calculateCameraZ()
  const cameraY = calculateCameraY()
  const modelY = calculateModelY()
  
  // Calcul de la position Y de l'ombre pour qu'elle soit exactement sous les pieds
  const calculateShadowY = () => {
    // L'ombre doit être positionnée juste sous les pieds du modèle
    // On calcule la position des pieds en fonction de la position Y du modèle et de sa taille
    // Les pieds sont approximativement à modelY - (hauteur du modèle / 2)
    // En tenant compte du scale, on ajuste la position de l'ombre
    const feetPosition = modelY - 1.0 * scale // Position estimée des pieds
    // L'ombre doit être légèrement en dessous des pieds pour un rendu réaliste
    const shadowOffset = -0.1 // Petit offset pour que l'ombre soit bien visible sous les pieds
    return feetPosition + shadowOffset
  }
  
  const shadowY = calculateShadowY()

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

          {/* Ombres de contact - positionnée sous les pieds */}
          <ContactShadows
            position={[0, shadowY, 0]}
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

