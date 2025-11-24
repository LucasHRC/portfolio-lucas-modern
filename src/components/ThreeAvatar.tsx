import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, useGLTF } from '@react-three/drei'
import { Suspense, useEffect, useRef } from 'react'
import type { Group } from 'three'

const MODEL_URL = '/models/Model-Lucas-Casual.glb'
useGLTF.preload(MODEL_URL)

const pointer = { x: 0, y: 0 }

function AvatarModel() {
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
    <group ref={group} position={[0, -1.2, 0]} scale={1.3}>
      <primitive object={gltf.scene} />
    </group>
  )
}

export default function ThreeAvatar() {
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

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 1.2, 4.2], fov: 45 }}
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

          {/* Modèle */}
          <AvatarModel />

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
            maxPolarAngle={Math.PI / 1.9}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}

