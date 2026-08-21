import React, { useEffect, useRef, useState } from 'react'
import { useThree} from '@react-three/fiber'
import * as THREE from 'three'
import { useControls } from 'leva'

export default function Environment() {
  const { scene } = useThree()
  const [cubeTexture, setCubeTexture] = useState(null)

  useEffect(() => {
    const loader = new THREE.CubeTextureLoader()
    loader.setPath('/assets/textures/environmentMap/')

    loader.load(
      ['pz.jpg', 'nz.jpg', 'py.jpg', 'ny.jpg', 'px.jpg', 'nx.jpg'],
      (texture) => {
        // texture.colorSpace = THREE.SRGBColorSpace
        scene.environment = texture
        // scene.background = texture
        setCubeTexture(texture)

        scene.traverse((child) => {
          if (child.isMesh && child.material && child.material.isMeshStandardMaterial) {
            child.material.envMap = texture
            child.material.envMapIntensity = controls.envMapIntensity
            child.material.needsUpdate = true
          }
        })
      },
      undefined,
      (err) => {
        console.error('Failed to load cube texture:', err)
      }
    )
  }, [scene])

  // Optional debugging controls
  const controls = useControls({
    ambientIntensity: { value: 0.75, min: 0, max: 10, step: 0.01 },
    ambientColor: '#ffffff',
    sunLightIntensity: { value: 0.0, min: 0, max: 10, step: 0.01 },
    sunLightX: { value: 0, min: -50, max: 50 },
    sunLightY: { value: -10, min: -50, max: 50 },
    sunLightZ: { value: 50, min: -50, max: 50 },
    envMapIntensity: { value: 3.5, min: 0, max: 4, step: 0.001 },
  })

  const ambientLightRef = useRef()
  const directionalLightRef = useRef()

  // Apply environment and update all relevant materials

  useEffect(() => {
    if (ambientLightRef.current) {
      ambientLightRef.current.color = new THREE.Color(controls.ambientColor)
      ambientLightRef.current.intensity = controls.ambientIntensity
    }
    if (directionalLightRef.current) {
      directionalLightRef.current.intensity = controls.sunLightIntensity
      directionalLightRef.current.position.set(
        controls.sunLightX,
        controls.sunLightY,
        controls.sunLightZ
      )
    }
  }, [controls])

  return (
    <>
      <ambientLight ref={ambientLightRef} />
      <directionalLight
        ref={directionalLightRef}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={15}
        shadow-normalBias={0.05}
      />
    </>
  )
}
