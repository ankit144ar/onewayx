import React, { useRef, useImperativeHandle, forwardRef } from 'react'
import * as THREE from 'three'
import { useGLTF } from '@react-three/drei'

const Store2 = forwardRef((props, ref) => {
  const { scene, nodes, materials } = useGLTF('/assets/Models/store.glb')
  const sceneRef = useRef()
  const floorRef = useRef()
  // Apply texture to walls
  const textureLoader = new THREE.TextureLoader()
  textureLoader.load('/assets/textures/wall/Walls_Baked_2k.jpg', (texture) => {
    scene.traverse((child) => {
      if (
        child instanceof THREE.Mesh &&
        ['Wall-1', 'Wall-2', 'Wall-3', 'Wall-4', 'Centre_Walls'].includes(child.name)
      ) {
        child.material.map = texture
        child.material.map.colorSpace = THREE.SRGBColorSpace
        child.material.map.flipY = false
      }

      if (child.name === 'Floor') {
        props.setFloorMesh(child)
      }
    })
  })

  // Expose the floor mesh via ref
  useImperativeHandle(ref, () => ({
    floor: floorRef.current,
  }))

  return <primitive object={scene} dispose={null} {...props} ref={sceneRef} />
})

export default Store2