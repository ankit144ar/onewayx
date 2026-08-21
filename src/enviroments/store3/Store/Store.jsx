// import React, { useRef, useImperativeHandle, forwardRef } from 'react'
// import * as THREE from 'three'
// import { useGLTF } from '@react-three/drei'

// const Store = forwardRef((props, ref) => {
//   const { scene, nodes, materials } = useGLTF('/assets/Models/store.glb')
//   const sceneRef = useRef()
//   const floorRef = useRef()
//   // Apply texture to walls
//   const textureLoader = new THREE.TextureLoader()
//   textureLoader.load('/assets/textures/wall/Walls_Baked_2k.jpg', (texture) => {
//     scene.traverse((child) => {
//       if (
//         child instanceof THREE.Mesh &&
//         ['Wall-1', 'Wall-2', 'Wall-3', 'Wall-4', 'Centre_Walls'].includes(child.name)
//       ) {
//         child.material.map = texture
//         child.material.map.colorSpace = THREE.SRGBColorSpace
//         child.material.map.flipY = false
//       }

//       if (child.name === 'Floor') {
//         props.setFloorMesh(child)
//       }
//     })
//   })

//   // Expose the floor mesh via ref
//   useImperativeHandle(ref, () => ({
//     floor: floorRef.current,
//   }))

//   console.log(nodes)

//   return <primitive object={scene} dispose={null} {...props} ref={sceneRef} />
// })

// export default Store


































import React, {
  useRef,
  useImperativeHandle,
  forwardRef,
  Suspense,
  useEffect,
} from "react";
import * as THREE from "three";
import { useGLTF, useVideoTexture, useTexture } from "@react-three/drei";
import useVideoStore from "../../gabar/util/video";
import { RigidBody } from "@react-three/rapier";

const Store = forwardRef((props, ref) => {
  const { videoFileData } = useVideoStore();
  const { scene, nodes, materials } = useGLTF("/assets/Models/store.glb");
  const sceneRef = useRef();
  const floorRef = useRef();
  useEffect(() => {
    console.log(nodes,materials);
  }, []);

  const videoURL =
    "https://conceptstorebucket.s3.us-east-1.amazonaws.com/app.onewayx.com/admin/gabaar-environment/Metaverse_1_Bottom_Optimised_1.mp4";

  // Load wall texture
  const textureLoader = new THREE.TextureLoader();
  textureLoader.load("/assets/textures/wall/Walls_Baked_2k.jpg", (texture) => {
    scene.traverse((child) => {
      if (
        child instanceof THREE.Mesh &&
        ["Wall-1", "Wall-2", "Wall-3", "Wall-4", "Centre_Walls"].includes(
          child.name
        )
      ) {
        child.material.map = texture;
        child.material.map.colorSpace = THREE.SRGBColorSpace;
        child.material.map.flipY = false;
      }

      if (child.name === "Floor") {
        props.setFloorMesh(child);
      }
    });
  });

  // Expose the floor mesh via ref
  useImperativeHandle(ref, () => ({
    floor: floorRef.current,
  }));

  return (
    <>
      {/* Original GLTF scene */}
      <primitive object={scene} dispose={null} {...props} ref={sceneRef} />
 <RigidBody type="fixed" colliders="trimesh">

        {/* Video-textured mesh manually rendered */}
      {nodes["campaign-mesh-1_2"] && materials["campaign-mesh-Material-1"] && (
        <mesh
          geometry={nodes["campaign-mesh-1_2"].geometry}
          material={materials["campaign-mesh-Material-1"]}
          position={[-7.97377347946167, 4.837588310241699, -16.464242935180664]}
          scale={[1, 1, 1]}
        >
          <Suspense
            fallback={
              <FallbackMaterial url={"/assets/Video/metaverse_2_Top.jpg"} />
            }
          >
            {/* { ( videoFileData !== undefined && (videoFileData?.endsWith('.mp4') || videoFileData?.includes('video'))) ?  <VideoMaterial url={videoFileData}/> :   <FallbackMaterial url={videoFileData}/>} */}
            <VideoMaterial url={videoFileData} />
          </Suspense>
        </mesh>
      )}

      {nodes["campaign-mesh-2_2"] && materials["campaign-mesh-Material-1"] && (
        <mesh
          geometry={nodes["campaign-mesh-2_2"].geometry}
          material={materials["campaign-mesh-Material-1"]}
          position={[-14.745943069458008, 4.837588310241699, 2.398003101348877]}
          scale={[1, 1, 1]}
        >
          <Suspense
            fallback={
              <FallbackMaterial url={"/assets/Video/metaverse_2_Top.jpg"} />
            }
          >
            {/* { ( videoFileData !== undefined && (videoFileData?.endsWith('.mp4') || videoFileData?.includes('video'))) ?  <VideoMaterial url={videoFileData}/> :   <FallbackMaterial url={videoFileData}/>} */}
            <VideoMaterial url={videoFileData} />
          </Suspense>
        </mesh>
      )}

      {nodes["campaign-mesh-3_2"] && materials["campaign-mesh-Material-1"] && (
        <mesh
          geometry={nodes["campaign-mesh-3_2"].geometry}
          material={materials["campaign-mesh-Material-1"]}
          position={[
            -16.172632217407227, 4.837588310241699, -3.2709476947784424,
          ]}
          scale={[1, 1, 1]}
        >
          <Suspense
            fallback={
              <FallbackMaterial url={"/assets/Video/metaverse_2_Top.jpg"} />
            }
          >
            {/* { ( videoFileData !== undefined && (videoFileData?.endsWith('.mp4') || videoFileData?.includes('video'))) ?  <VideoMaterial url={videoFileData}/> :   <FallbackMaterial url={videoFileData}/>} */}
            <VideoMaterial url={videoFileData} />
          </Suspense>
        </mesh>
      )}      

 </RigidBody>

    </>
  );
});

export default Store;

// Video material helper
function VideoMaterial({ url }) {
  const texture = useVideoTexture(url);
  texture.flipY = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  return <meshBasicMaterial map={texture} toneMapped={false} />;
}

// Image fallback material
function FallbackMaterial({ url }) {
  const texture = useTexture(url);
  texture.flipY = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  return <meshBasicMaterial map={texture} toneMapped={false} />;
}

// Preload GLTF
useGLTF.preload("/assets/Models/store.glb");
