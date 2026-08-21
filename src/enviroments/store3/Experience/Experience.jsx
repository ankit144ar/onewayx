import { CameraControls } from "@react-three/drei";
import { Perf } from "r3f-perf";
import { useRef, useEffect, useState } from "react";
import Store from "../Store/Store";
import Store2 from "../Store/Store2";
import Environment from "../Environment/Environment";
import PostprocessingEffects from "../Postprocessing/PostprocessingEffect";
import { Physics, RigidBody } from "@react-three/rapier";
import { Ground } from "../../gabar/experience/Ground";
import { degToRad } from "three/src/math/MathUtils.js";
import { Player } from "../Player/Player";
import { CustomCameraControls } from "../Player/CustomCameraControls";
import ModelProducts from "../../gabar/experience/ModelProducts";

export default function Experience({
  variation,
  debug,
  cartProductDetails,
  productData,
}) {
  const cameraControlsRef = useRef();
  const storeRef = useRef();
  let isTrue = variation !== 3 ? true : false;
  const [floorMesh, setFloorMesh] = useState(null);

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
      {/* <Physics gravity={[0, -20, 0]}>
        <group rotation={[0, degToRad(175), 0]} position={[-28.5, -1, 0]}>
          <Ground />
          <Store setFloorMesh={setFloorMesh} />
          <Environment />
          {floorMesh && <PostprocessingEffects floor={floorMesh} />}
           <CustomCameraControls/>
          <Player/> 
           <CameraControls 
        ref={cameraControlsRef}
        makeDefault 
        applyCameraUp
      />
        </group>
         <RigidBody type="fixed">
                        {productData && (
                          <ModelProducts
                            productData={productData}
                            hasToken={isTrue}
                            cartProductDetails={cartProductDetails}
                          />
                        )}
                      </RigidBody>
        
      </Physics> */}

      <Environment />
      {floorMesh && <PostprocessingEffects floor={floorMesh} />}
      <CameraControls ref={cameraControlsRef} makeDefault applyCameraUp />
      <Physics gravity={[0, -20, 0]}>
        <Ground />
        <Store2 setFloorMesh={setFloorMesh} />
        <RigidBody type="fixed">
          {productData && (
            <ModelProducts
              productData={productData}
              hasToken={isTrue}
              cartProductDetails={cartProductDetails}
            />
          )}
        </RigidBody>
      </Physics>

      {/* <Store2 setFloorMesh={setFloorMesh} />
      <Environment />
      {floorMesh && <PostprocessingEffects floor={floorMesh} />}
      <CameraControls ref={cameraControlsRef} makeDefault applyCameraUp /> */}
    </>
  );
}
