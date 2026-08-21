import {
  CameraControls,
  FirstPersonControls,
  OrbitControls,
  Instance,
  Instances,
} from "@react-three/drei";
import { Perf } from "r3f-perf";
import { useRef, useEffect, useState } from "react";
import Store from "../Store/Store";
import Environment from "../Environment/Environment";
import PostprocessingEffects from "../Postprocessing/PostprocessingEffect";
import { Physics, RigidBody } from "@react-three/rapier";
import ModelProducts from "../../gabar/experience/ModelProducts";
import CameraAvatarController from "../Controls/CameraAvatarController";
import { Ground } from "../../gabar/experience/Ground";

export default function Experience2({
  variation,
  debug,
  cartProductDetails,
  productData,
}) {
  const cameraControlsRef = useRef();
  const storeRef = useRef();
  const [floorMesh, setFloorMesh] = useState(null);
  let isTrue = variation !== 3 ? true : false;

  useEffect(() => {
    if (storeRef.current?.floor) {
      setFloorMesh(storeRef.current.floor);
    }
  }, [storeRef.current]);

  useEffect(() => {
    if (cameraControlsRef.current) {
      // Set the initial camera position and target
      cameraControlsRef.current.setLookAt(
        6,
        3.75,
        -9.9, // camera position
        -9.1,
        4,
        -9, // target position
        false // animate
      );
    }
  }, []);

  useEffect(() => {
    if (storeRef.current?.floor) {
      setFloorMesh(storeRef.current.floor);
    }
  }, [storeRef.current]);

  return (
    <>
      {debug ? <Perf position="top-left" /> : null}
      <Physics  debug={debug}>
        {/* <RigidBody type="fixed" colliders="cuboid"> */}
        <RigidBody type="fixed" colliders="trimesh">
          <Store setFloorMesh={setFloorMesh} />
        </RigidBody>

        <RigidBody type="fixed">
          {productData && (
            <ModelProducts
              productData={productData}
              hasToken={isTrue}
              cartProductDetails={cartProductDetails}
            />
          )}
        </RigidBody>

        <CameraAvatarController cameraControlsRef={cameraControlsRef}  />
        
      </Physics>

      <Environment />
      {floorMesh && <PostprocessingEffects floor={floorMesh} />}
      {/* <Testing2 count={1000}/> */}
    </>
  );
}

// function Testing({ count = 1 }) {
// 	return (
// 	  <>
// 		{Array.from({ length: count }, (_, index) => (
// 		  <mesh
// 			key={index}
// 			receiveShadow
// 			position={[
// 			  (Math.random() - 0.5) * 20, // random X position between -10 and 10
// 			  (Math.random() - 0.5) * 20, // random Y position between -10 and 10
// 			  (Math.random() - 0.5) * 20  // random Z position between -10 and 10
// 			]}
// 			rotation={[
// 			  Math.random() * Math.PI, // random X rotation
// 			  Math.random() * Math.PI, // random Y rotation
// 			  Math.random() * Math.PI  // random Z rotation
// 			]}
// 			geometry={new THREE.BoxGeometry(1, 1, 1)}
// 			material={new THREE.MeshStandardMaterial({ color: 0xff0000, wireframe: false })}
// 		  />
// 		))}
// 	  </>
// 	);
//   }

//   function Testing2({ count = 1 }) {
// 	return (
// 	  <Instances limit={count}>
// 		<boxGeometry args={[1, 1, 1]} />
// 		<meshStandardMaterial color="red" />
// 		{Array.from({ length: count }, (_, i) => (
// 		  <Instance castShadow receiveShadow
// 			key={i}
// 			position={[
// 			  (Math.random() - 0.5) * 20,
// 			  (Math.random() - 0.5) * 20,
// 			  (Math.random() - 0.5) * 20
// 			]}
// 			rotation={[
// 			  Math.random() * Math.PI,
// 			  Math.random() * Math.PI,
// 			  Math.random() * Math.PI
// 			]}
// 		  />
// 		))}
// 	  </Instances>
// 	);
//   }
