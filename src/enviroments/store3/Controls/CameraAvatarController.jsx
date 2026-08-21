// import React, { useRef, useEffect } from "react";
// import { useFrame, useThree } from "@react-three/fiber";
// import { RigidBody } from "@react-three/rapier";
// import * as THREE from "three";
// import nipplejs from "nipplejs";

// export default function CameraAvatarController({ cameraControlsRef }) {
//   const bodyRef = useRef(null);
//   const bodyApi = useRef(null);
//   const { camera, gl } = useThree();

//   const keys = useRef({});
//   const joystick = useRef({ x: 0, z: 0 });
//   const yaw = useRef(0);
//   const euler = new THREE.Euler(0, 0, 0, "YXZ");
//   const moveSpeed = 4;

//   useEffect(() => {
//     if (bodyRef.current) {
//       bodyApi.current = bodyRef.current;
//     }
//   }, []);

//   useEffect(() => {
//     const zone = document.querySelector(".dynamic_joystick");
//     if (!zone) return;
//     const manager = nipplejs.create({ zone, mode: "static", size: 100 });
//     manager.on("move", (_, data) => {
//       const rad = data.angle.radian;
//       const force = data.force;
//       joystick.current.x = Math.sin(rad) * force;
//       joystick.current.z = -Math.cos(rad) * force;
//     });
//     manager.on("end", () => {
//       joystick.current = { x: 0, z: 0 };
//     });
//     return () => manager.destroy();
//   }, []);

//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       keys.current[e.key.toLowerCase()] = true;
//     };
//     const handleKeyUp = (e) => {
//       keys.current[e.key.toLowerCase()] = false;
//     };
//     window.addEventListener("keydown", handleKeyDown);
//     window.addEventListener("keyup", handleKeyUp);
//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//       window.removeEventListener("keyup", handleKeyUp);
//     };
//   }, []);

//   useEffect(() => {
//     let dragging = false;
//     let lastX = 0;
//     const onMouseDown = (e) => {
//       dragging = true;
//       lastX = e.clientX;
//     };
//     const onMouseMove = (e) => {
//       if (!dragging) return;
//       yaw.current += (e.clientX - lastX) * 0.002;
//       lastX = e.clientX;
//     };
//     const onMouseUp = () => {
//       dragging = false;
//     };

//     gl.domElement.addEventListener("mousedown", onMouseDown);
//     gl.domElement.addEventListener("mousemove", onMouseMove);
//     window.addEventListener("mouseup", onMouseUp);
//     return () => {
//       gl.domElement.removeEventListener("mousedown", onMouseDown);
//       gl.domElement.removeEventListener("mousemove", onMouseMove);
//       window.removeEventListener("mouseup", onMouseUp);
//     };
//   }, [gl]);

//   useFrame(() => {
//     if (!bodyApi.current) return;

//     let x = joystick.current.x;
//     let z = joystick.current.z;
//     if (x === 0 && z === 0) {
//       if (keys.current["w"] || keys.current["arrowup"]) z = -1;
//       if (keys.current["s"] || keys.current["arrowdown"]) z = 1;
//       if (keys.current["a"] || keys.current["arrowleft"]) x = -1;
//       if (keys.current["d"] || keys.current["arrowright"]) x = 1;
//     }

//     const len = Math.hypot(x, z) || 1;
//     x /= len;
//     z /= len;

//     const dir = new THREE.Vector3(x, 0, z).applyEuler(
//       new THREE.Euler(0, yaw.current, 0)
//     );
//     bodyApi.current.setLinvel({
//       x: dir.x * moveSpeed,
//       y: 0,
//       z: dir.z * moveSpeed,
//     });

//     euler.set(0, yaw.current, 0);
//     camera.quaternion.setFromEuler(euler);

//     const pos = bodyRef.current.translation();
//     camera.position.set(pos.x, pos.y + 2.75, pos.z);

//     if (cameraControlsRef?.current) {
//       cameraControlsRef.current.setLookAt(
//         pos.x,
//         pos.y + 2.75,
//         pos.z,
//         pos.x,
//         pos.y,
//         pos.z,
//         false
//       );
//     }
//   });

//   return (
//     <RigidBody
//       ref={bodyRef}
//       colliders="ball"
//       mass={1}
//       position={[6, 2.75, -9.9]}
//       fixedRotation
//       canSleep={false}
//     >
//       <mesh>
//         <sphereGeometry args={[1.5, 32, 32]} />
//         <meshStandardMaterial
//           color="white"
//           transparent
//           opacity={0.05}
//           wireframe
//         />
//       </mesh>
//     </RigidBody>
//   );
// }





































// Correct
// import React, { useRef, useEffect, useState } from "react";
// import { useFrame, useThree } from "@react-three/fiber";
// import { RigidBody } from "@react-three/rapier";
// import * as THREE from "three";
// import nipplejs from "nipplejs";

// export default function CameraAvatarController({ cameraControlsRef }) {
//   const bodyRef = useRef(null);
//   const bodyApi = useRef(null);
//   const { camera, gl, scene } = useThree();

//   const keys = useRef({});
//   const joystick = useRef({ x: 0, z: 0 });
//   const yaw = useRef(0);
//   const euler = new THREE.Euler(0, 0, 0, "YXZ");
//   const moveSpeed = 4;

//   const [target, setTarget] = useState(null);
//   const animationStartTime = useRef(null);
//   const animationStartPos = useRef(null);
//   const animationDuration = 2;
//   const [physicsEnabled, setPhysicsEnabled] = useState(true);

//   useEffect(() => {
//     if (bodyRef.current) bodyApi.current = bodyRef.current;
//   }, []);

//  useEffect(() => {
//     yaw.current = Math.PI / 2;           
//     if (cameraControlsRef?.current) {
//       requestAnimationFrame(() => {
//         cameraControlsRef.current.setLookAt(
//           6, 3.75, -9.9,
//           -9.1, 4, -9,
//           false
//         );
//       });
//     }
//   }, [cameraControlsRef]);

//   useEffect(() => {
//     const zone = document.querySelector(".dynamic_joystick");
//     if (!zone) return;
//     const manager = nipplejs.create({ zone, mode: "static", size: 100 });
//     manager.on("move", (_, data) => {
//       const rad = data.angle.radian, force = data.force;
//       joystick.current.x = Math.sin(rad) * force;
//       joystick.current.z = -Math.cos(rad) * force;
//     });
//     manager.on("end", () => (joystick.current = { x: 0, z: 0 }));
//     return () => manager.destroy();
//   }, []);

//   useEffect(() => {
//     const down = e => (keys.current[e.key.toLowerCase()] = true);
//     const up = e => (keys.current[e.key.toLowerCase()] = false);
//     window.addEventListener("keydown", down);
//     window.addEventListener("keyup", up);
//     return () => {
//       window.removeEventListener("keydown", down);
//       window.removeEventListener("keyup", up);
//     };
//   }, []);

//   useEffect(() => {
//     let dragging = false, lastX = 0;
//     const down = e => { dragging = true; lastX = e.clientX; };
//     const move = e => {
//       if (!dragging) return;
//       yaw.current += (e.clientX - lastX) * 0.002;
//       lastX = e.clientX;
//     };
//     const up = () => { dragging = false; };
//     gl.domElement.addEventListener("mousedown", down);
//     gl.domElement.addEventListener("mousemove", move);
//     window.addEventListener("mouseup", up);
//     return () => {
//       gl.domElement.removeEventListener("mousedown", down);
//       gl.domElement.removeEventListener("mousemove", move);
//       window.removeEventListener("mouseup", up);
//     };
//   }, [gl]);

//   useEffect(() => {
//     const ray = new THREE.Raycaster();
//     const mouse = new THREE.Vector2();
//     const dbl = e => {
//       const rect = gl.domElement.getBoundingClientRect();
//       mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
//       mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
//       ray.setFromCamera(mouse, camera);
//       const hits = ray.intersectObjects(scene.children, true);
//       if (hits.length && bodyRef.current) {
//         const pt = hits[0].point;
//         animationStartPos.current = bodyRef.current.translation();
//         animationStartTime.current = performance.now();
//         setPhysicsEnabled(false);
//         setTarget(new THREE.Vector3(pt.x, 2.75, pt.z));
//       }
//     };
//     gl.domElement.addEventListener("dblclick", dbl);
//     return () => gl.domElement.removeEventListener("dblclick", dbl);
//   }, [gl, camera, scene]);

//   useFrame(() => {
//     if (!bodyApi.current) return;
//     const pos = bodyRef.current.translation();
//     if (target && animationStartTime.current) {
//       const t = Math.min((performance.now() - animationStartTime.current) / (animationDuration * 1000), 1);
//       const x = THREE.MathUtils.lerp(animationStartPos.current.x, target.x, t);
//       const z = THREE.MathUtils.lerp(animationStartPos.current.z, target.z, t);
//       bodyApi.current.setTranslation({ x, y: 2.75, z }, true);
//       if (t >= 1) {
//         setTarget(null);
//         animationStartTime.current = null;
//         setPhysicsEnabled(true);
//       }
//     } else if (physicsEnabled) {
//       let x = joystick.current.x, z = joystick.current.z;
//       if (!x && !z) {
//         if (keys.current.w || keys.current.arrowup) z = -1;
//         if (keys.current.s || keys.current.arrowdown) z = 1;
//         if (keys.current.a || keys.current.arrowleft) x = -1;
//         if (keys.current.d || keys.current.arrowright) x = 1;
//       }
//       const len = Math.hypot(x, z) || 1;
//       const dir = new THREE.Vector3(x/len, 0, z/len).applyEuler(euler.set(0, yaw.current, 0));
//       bodyApi.current.setLinvel({ x: dir.x * moveSpeed, y: 0, z: dir.z * moveSpeed });
//     }
//     euler.set(0, yaw.current, 0);
//     camera.quaternion.setFromEuler(euler);
//     camera.position.set(pos.x, pos.y + 2.75, pos.z);
//   });

//   return (
//     <RigidBody ref={bodyRef} colliders="ball" mass={1} position={[6,2.75,-9.9]} fixedRotation canSleep={false}>
//       <mesh>
//         <sphereGeometry args={[1.5,32,32]} />
//         <meshStandardMaterial color="white" transparent opacity={0.05} wireframe />
//       </mesh>
//     </RigidBody>
//   );
// }









// import React, { useRef, useEffect, useState } from "react";
// import { useFrame, useThree } from "@react-three/fiber";
// import { RigidBody } from "@react-three/rapier";
// import * as THREE from "three";
// import nipplejs from "nipplejs";
// import useStore from "../../gabar/util/3dstore";

// export default function CameraAvatarController({ cameraControlsRef }) {
//   const bodyRef = useRef(null);
//   const bodyApi = useRef(null);
//   const { camera, gl, scene } = useThree();
//   const {t } = useStore();

//   const keys = useRef({});
//   const joystick = useRef({ x: 0, z: 0 });
//   const yaw = useRef(0);
//   const euler = new THREE.Euler(0, 0, 0, "YXZ");
//   const moveSpeed = 7.5;

//   const [target, setTarget] = useState(null);
//   const [isAnimating, setIsAnimating] = useState(false);

//   const animationStartTime = useRef(null);
//   const animationStartPos = useRef(null);
//   const animationDuration = 1.5;

//   useEffect(() => {
//     if (bodyRef.current) bodyApi.current = bodyRef.current;
//   }, []);

//   // Initial camera orientation (90° yaw)
//   useEffect(() => {
//     yaw.current = Math.PI / 2;
//     if (cameraControlsRef?.current) {
//       requestAnimationFrame(() => {
//         cameraControlsRef.current.setLookAt(
//           6, 3.75, -9.9,
//           -9.1, 4, -9,
//           false
//         );
//       });
//     }
//   }, [cameraControlsRef]);

//   // Joystick setup
//   useEffect(() => {
//     const zone = document.querySelector(".dynamic_joystick");
//     if (!zone) return;
//     const manager = nipplejs.create({ zone, mode: "static", size: 100 });
//     manager.on("move", (_, data) => {
//       const rad = data.angle.radian;
//       const force = data.force;
//       joystick.current.x = Math.sin(rad) * force;
//       joystick.current.z = -Math.cos(rad) * force;
//     });
//     manager.on("end", () => (joystick.current = { x: 0, z: 0 }));
//     return () => manager.destroy();
//   }, []);

//   // Keyboard setup
//   useEffect(() => {
//     const down = e => (keys.current[e.key.toLowerCase()] = true);
//     const up = e => (keys.current[e.key.toLowerCase()] = false);
//     window.addEventListener("keydown", down);
//     window.addEventListener("keyup", up);
//     return () => {
//       window.removeEventListener("keydown", down);
//       window.removeEventListener("keyup", up);
//     };
//   }, []);

//   // Mouse yaw control
//   useEffect(() => {
//     let dragging = false;
//     let lastX = 0;
//     const down = e => { dragging = true; lastX = e.clientX; };
//     const move = e => {
//       if (!dragging) return;
//       yaw.current += (e.clientX - lastX) * 0.002;
//       lastX = e.clientX;
//     };
//     const up = () => { dragging = false; };
//     gl.domElement.addEventListener("mousedown", down);
//     gl.domElement.addEventListener("mousemove", move);
//     window.addEventListener("mouseup", up);
//     return () => {
//       gl.domElement.removeEventListener("mousedown", down);
//       gl.domElement.removeEventListener("mousemove", move);
//       window.removeEventListener("mouseup", up);
//     };
//   }, [gl]);

//   // Double-click: move only when clicking on floor mesh
//   useEffect(() => {
//     const raycaster = new THREE.Raycaster();
//     const mouse = new THREE.Vector2();
//     const handleDbl = e => {
//       const rect = gl.domElement.getBoundingClientRect();
//       mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
//       mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
//       raycaster.setFromCamera(mouse, camera);
//       const hits = raycaster.intersectObjects(scene.children, true);
//       const floorHit = hits.find(h => h.object.name === "Floor");
//       if (floorHit && bodyRef.current) {
//         const pt = floorHit.point;
//         animationStartPos.current = bodyRef.current.translation();
//         animationStartTime.current = performance.now();
//         setTarget(new THREE.Vector3(pt.x, 2.75, pt.z));
//         setIsAnimating(true);
//       }
//     };
//     gl.domElement.addEventListener("dblclick", handleDbl);
//     return () => gl.domElement.removeEventListener("dblclick", handleDbl);
//   }, [gl, camera, scene]);

//   // Frame loop
//   const smoothCameraTarget = new THREE.Vector3();
//   useFrame(() => {
//     if (!bodyApi.current) return;
//     const pos = bodyRef.current.translation();

//     if (isAnimating && target && animationStartTime.current && animationStartPos.current) {
//       const elapsed = (performance.now() - animationStartTime.current) / 1000;
//       const rawT = Math.min(elapsed / animationDuration, 1);
//       const t = rawT * rawT * (3 - 2 * rawT);
//       const x = THREE.MathUtils.lerp(animationStartPos.current.x, target.x, t);
//       const z = THREE.MathUtils.lerp(animationStartPos.current.z, target.z, t);
//       bodyApi.current.setTranslation({ x, y: 2.75, z }, true);
//       if (rawT >= 1) {
//         bodyApi.current.setTranslation({ x: target.x, y: 2.75, z: target.z }, true);
//         setIsAnimating(false);
//         animationStartTime.current = null;
//         animationStartPos.current = null;
//         setTarget(null);
//       }
//     } else {
//       let x = joystick.current.x;
//       let z = joystick.current.z;
//       if (!x && !z) {
//         if (keys.current.w || keys.current.arrowup) z = -1;
//         if (keys.current.s || keys.current.arrowdown) z = 1;
//         if (keys.current.a || keys.current.arrowleft) x = -1;
//         if (keys.current.d || keys.current.arrowright) x = 1;
//       }
//       const len = Math.hypot(x, z) || 1;
//       const dir = new THREE.Vector3(x/len, 0, z/len).applyEuler(euler.set(0, yaw.current, 0));
//       bodyApi.current.setLinvel({ x: dir.x * moveSpeed, y: 0, z: dir.z * moveSpeed });
//     }

//     // yaw-only camera
//     euler.set(0, yaw.current, 0);
//     camera.quaternion.setFromEuler(euler);
//     // smooth camera follow
//     smoothCameraTarget.set(pos.x, pos.y + 2.75, pos.z);
//     camera.position.lerp(smoothCameraTarget, 0.2);
//   });


//   useEffect(() => {
//     alert('edit');
    
//   },[t])

//   return (
//     <RigidBody ref={bodyRef} colliders="ball" mass={1} position={[6, 2.75, -9.9]} fixedRotation canSleep={false}>
//       <mesh castShadow={false} receiveShadow={false}>
//         <sphereGeometry args={[1.5, 32, 32]} />
//         <meshStandardMaterial color="white" transparent opacity={0.001}  />
//       </mesh>
//     </RigidBody>
//   );
// }






//nooooooooooooooooooooo
// import React, { useRef, useEffect, useState } from "react";
// import { useFrame, useThree } from "@react-three/fiber";
// import { RigidBody } from "@react-three/rapier";
// import * as THREE from "three";
// import nipplejs from "nipplejs";

// export default function CameraAvatarController({ cameraControlsRef }) {
//   const bodyRef = useRef(null);
//   const bodyApi = useRef(null);
//   const { camera, gl, scene } = useThree();

//   const keys = useRef({});
//   const joystick = useRef({ x: 0, z: 0 });
//   const yaw = useRef(0);
//   const euler = new THREE.Euler(0, 0, 0, "YXZ");
//   const moveSpeed = 4;

//   const [target, setTarget] = useState(null);
//   const [isAnimating, setIsAnimating] = useState(false);

//   const animationStartTime = useRef(null);
//   const animationStartPos = useRef(null);
//   const animationDuration = 1.5;

//   useEffect(() => {
//     if (bodyRef.current) bodyApi.current = bodyRef.current;
//   }, []);

//   // Initial camera orientation (90° yaw)
//   useEffect(() => {
//     yaw.current = Math.PI / 2;
//     if (cameraControlsRef?.current) {
//       requestAnimationFrame(() => {
//         cameraControlsRef.current.setLookAt(
//           6, 3.75, -9.9,
//           -9.1, 4, -9,
//           false
//         );
//       });
//     }
//   }, [cameraControlsRef]);

//   // Joystick setup
//   useEffect(() => {
//     const zone = document.querySelector(".dynamic_joystick");
//     if (!zone) return;
//     const manager = nipplejs.create({ zone, mode: "static", size: 100 });
//     manager.on("move", (_, data) => {
//       const rad = data.angle.radian;
//       const force = data.force;
//       joystick.current.x = Math.sin(rad) * force;
//       joystick.current.z = -Math.cos(rad) * force;
//     });
//     manager.on("end", () => (joystick.current = { x: 0, z: 0 }));
//     return () => manager.destroy();
//   }, []);

//   // Keyboard setup
//   useEffect(() => {
//     const down = e => (keys.current[e.key.toLowerCase()] = true);
//     const up = e => (keys.current[e.key.toLowerCase()] = false);
//     window.addEventListener("keydown", down);
//     window.addEventListener("keyup", up);
//     return () => {
//       window.removeEventListener("keydown", down);
//       window.removeEventListener("keyup", up);
//     };
//   }, []);

//   // Mouse yaw control
//   useEffect(() => {
//     let dragging = false;
//     let lastX = 0;
//     const down = e => { dragging = true; lastX = e.clientX; };
//     const move = e => {
//       if (!dragging) return;
//       yaw.current += (e.clientX - lastX) * 0.002;
//       lastX = e.clientX;
//     };
//     const up = () => { dragging = false; };
//     gl.domElement.addEventListener("mousedown", down);
//     gl.domElement.addEventListener("mousemove", move);
//     window.addEventListener("mouseup", up);
//     return () => {
//       gl.domElement.removeEventListener("mousedown", down);
//       gl.domElement.removeEventListener("mousemove", move);
//       window.removeEventListener("mouseup", up);
//     };
//   }, [gl]);

//   // Double-click: move only when clicking on floor mesh
//   useEffect(() => {
//     const raycaster = new THREE.Raycaster();
//     const mouse = new THREE.Vector2();
//     const handleDbl = e => {
//       const rect = gl.domElement.getBoundingClientRect();
//       mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
//       mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
//       raycaster.setFromCamera(mouse, camera);
//       const hits = raycaster.intersectObjects(scene.children, true);
//       const floorHit = hits.find(h => h.object.name === "Floor");
//       if (floorHit && bodyRef.current) {
//         const pt = floorHit.point;
//         animationStartPos.current = bodyRef.current.translation();
//         animationStartTime.current = performance.now();
//         setTarget(new THREE.Vector3(pt.x, 2.75, pt.z));
//         setIsAnimating(true);
//       }
//     };
//     gl.domElement.addEventListener("dblclick", handleDbl);
//     return () => gl.domElement.removeEventListener("dblclick", handleDbl);
//   }, [gl, camera, scene]);

//   // Frame loop
//   const smoothCameraTarget = new THREE.Vector3();
//   useFrame(() => {
//     if (!bodyApi.current) return;
//     const pos = bodyRef.current.translation();

//     if (isAnimating && target && animationStartTime.current && animationStartPos.current) {
//       const elapsed = (performance.now() - animationStartTime.current) / 1000;
//       const rawT = Math.min(elapsed / animationDuration, 1);
//       const t = rawT * rawT * (3 - 2 * rawT);
//       const x = THREE.MathUtils.lerp(animationStartPos.current.x, target.x, t);
//       const z = THREE.MathUtils.lerp(animationStartPos.current.z, target.z, t);
//       bodyApi.current.setTranslation({ x, y: 2.75, z }, true);
//       if (rawT >= 1) {
//         bodyApi.current.setTranslation({ x: target.x, y: 2.75, z: target.z }, true);
//         setIsAnimating(false);
//         animationStartTime.current = null;
//         animationStartPos.current = null;
//         setTarget(null);
//       }
//     } else {
//       let x = joystick.current.x;
//       let z = joystick.current.z;
//       if (x === 0 && z === 0) {
//         if (keys.current.w || keys.current.arrowup) z = -1;
//         if (keys.current.s || keys.current.arrowdown) z = 1;
//         if (keys.current.a || keys.current.arrowleft) x = -1;
//         if (keys.current.d || keys.current.arrowright) x = 1;
//       }
//       const noInput = x === 0 && z === 0;
//       if (noInput) {
//         bodyApi.current.setLinvel({ x: 0, y: 0, z: 0 });
//       } else {
//         const len = Math.hypot(x, z) || 1;
//         const dir = new THREE.Vector3(x / len, 0, z / len).applyEuler(
//           euler.set(0, yaw.current, 0)
//         );
//         bodyApi.current.setLinvel({ x: dir.x * moveSpeed, y: 0, z: dir.z * moveSpeed });
//       }
//     }
//     // yaw-only camera
//     euler.set(0, yaw.current, 0);
//     camera.quaternion.setFromEuler(euler);
//     // smooth camera follow
//     smoothCameraTarget.set(pos.x, pos.y + 2.75, pos.z);
//     camera.position.lerp(smoothCameraTarget, 0.2);
//   });

//   return (
//     <RigidBody ref={bodyRef} colliders="ball" mass={1} position={[6, 2.75, -9.9]} fixedRotation canSleep={false} linearDamping={5} angularDamping={5}>
//       <mesh castShadow={false} receiveShadow={false}>
//         <sphereGeometry args={[1.5, 32, 32]} />
//         <meshStandardMaterial color="white" transparent opacity={0.05} />
//       </mesh>
//     </RigidBody>
//   );
// }






import React, { useRef, useEffect, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import * as THREE from "three";
import nipplejs from "nipplejs";
import useStore from "../../gabar/util/3dstore";

export default function CameraAvatarController({ cameraControlsRef }) {
  const bodyRef = useRef(null);
  const bodyApi = useRef(null);
  const { camera, gl, scene } = useThree();
  const { t } = useStore();

  const keys = useRef({});
  const joystick = useRef({ x: 0, z: 0 });
  const yaw = useRef(0);
  const euler = new THREE.Euler(0, 0, 0, "YXZ");
  const moveSpeed = 7.5;

  const [target, setTarget] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const animationStartTime = useRef(null);
  const animationStartPos = useRef(null);
  const animationDuration = 1.5;

  // Home positions & orientation
  const homePos = useRef(new THREE.Vector3(6, 2.75, -9.9));
  const homeYaw = useRef(Math.PI / 2);

  useEffect(() => {
    if (bodyRef.current) bodyApi.current = bodyRef.current;
  }, []);

  // Initial camera orientation
  useEffect(() => {
    yaw.current = homeYaw.current;
    if (cameraControlsRef?.current) {
      requestAnimationFrame(() => {
        cameraControlsRef.current.setLookAt(
          homePos.current.x,
          homePos.current.y,
          homePos.current.z,
          -9.1,
          4,
          -9,
          false
        );
      });
    }
  }, [cameraControlsRef]);

  // Reset sphere & camera when `t` changes
  useEffect(() => {
    if (!bodyApi.current) return;
    bodyApi.current.setTranslation(
      { x: homePos.current.x, y: homePos.current.y, z: homePos.current.z },
      true
    );
    bodyApi.current.setLinvel({ x: 0, y: 0, z: 0 });
    yaw.current = homeYaw.current;
    camera.position.set(
      homePos.current.x,
      homePos.current.y,
      homePos.current.z
    );
    camera.quaternion.setFromEuler(
      new THREE.Euler(0, homeYaw.current, 0)
    );
    if (cameraControlsRef?.current) {
      cameraControlsRef.current.setLookAt(
        homePos.current.x,
        homePos.current.y,
        homePos.current.z,
        -9.1,
        4,
        -9,
        false
      );
    }
  }, [t, camera, cameraControlsRef]);

  // Joystick
  useEffect(() => {
    const zone = document.querySelector(".dynamic_joystick");
    if (!zone) return;
    const manager = nipplejs.create({ zone, mode: "static", size: 100 });
    manager.on("move", (_, data) => {
      joystick.current.x = Math.sin(data.angle.radian) * data.force;
      joystick.current.z = -Math.cos(data.angle.radian) * data.force;
    });
    manager.on("end", () => (joystick.current = { x: 0, z: 0 }));
    return () => manager.destroy();
  }, []);

  // Keyboard
  useEffect(() => {
    const down = e => (keys.current[e?.key?.toLowerCase()] = true);
    const up = e => (keys.current[e?.key?.toLowerCase()] = false);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  // Mouse yaw
  useEffect(() => {
    let dragging = false,
      lastX = 0;
    const down = e => {
      dragging = true;
      lastX = e.clientX;
    };
    const move = e => {
      if (!dragging) return;
      yaw.current += (e.clientX - lastX) * 0.002;
      lastX = e.clientX;
    };
    const up = () => {
      dragging = false;
    };
    gl.domElement.addEventListener("mousedown", down);
    gl.domElement.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return () => {
      gl.domElement.removeEventListener("mousedown", down);
      gl.domElement.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, [gl]);

  // Double-click on floor
  useEffect(() => {
    const ray = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const handleDbl = e => {
      const rect = gl.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      ray.setFromCamera(mouse, camera);
      const hits = ray.intersectObjects(scene.children, true);
      const floorHit = hits.find(h => h.object.name === "Floor");
      if (floorHit && bodyRef.current) {
        const pt = floorHit.point;
        animationStartPos.current = bodyRef.current.translation();
        animationStartTime.current = performance.now();
        setTarget(new THREE.Vector3(pt.x, 2.75, pt.z));
        setIsAnimating(true);
      }
    };
    gl.domElement.addEventListener("dblclick", handleDbl);
    return () =>
      gl.domElement.removeEventListener("dblclick", handleDbl);
  }, [gl, camera, scene]);

  // Frame loop
  const smoothCameraTarget = new THREE.Vector3();
  useFrame(() => {
    if (!bodyApi.current) return;
    const pos = bodyRef.current.translation();

    if (
      isAnimating &&
      target &&
      animationStartTime.current &&
      animationStartPos.current
    ) {
      const elapsed =
        (performance.now() - animationStartTime.current) / 1000;
      const rawT = Math.min(elapsed / animationDuration, 1);
      const t = rawT * rawT * (3 - 2 * rawT); // smoothstep
      const x = THREE.MathUtils.lerp(
        animationStartPos.current.x,
        target.x,
        t
      );
      const z = THREE.MathUtils.lerp(
        animationStartPos.current.z,
        target.z,
        t
      );
      bodyApi.current.setTranslation({ x, y: 2.75, z }, true);
      if (rawT >= 1) {
        bodyApi.current.setTranslation(
          { x: target.x, y: 2.75, z: target.z },
          true
        );
        setIsAnimating(false);
        animationStartTime.current = null;
        animationStartPos.current = null;
        setTarget(null);
      }
    } else {
      let x = joystick.current.x;
      let z = joystick.current.z;
      if (!x && !z) {
        if (keys.current.w || keys.current.arrowup) z = -1;
        if (keys.current.s || keys.current.arrowdown) z = 1;
        if (keys.current.a || keys.current.arrowleft) x = -1;
        if (keys.current.d || keys.current.arrowright) x = 1;
      }
      const len = Math.hypot(x, z) || 1;
      const dir = new THREE.Vector3(x / len, 0, z / len).applyEuler(
        euler.set(0, yaw.current, 0)
      );
      bodyApi.current.setLinvel({
        x: dir.x * moveSpeed,
        y: 0,
        z: dir.z * moveSpeed,
      });
    }

    // Yaw-only camera
    euler.set(0, yaw.current, 0);
    camera.quaternion.setFromEuler(euler);

    // Smooth follow
    smoothCameraTarget.set(pos.x, pos.y + 2.75, pos.z);
    camera.position.lerp(smoothCameraTarget, 0.2);
  });

  return (
    <RigidBody
      ref={bodyRef}
      colliders="ball"
      mass={1}
      position={[6, 2.75, -9.9]}
      fixedRotation
      canSleep={false}
    >
      <mesh castShadow={false} receiveShadow={false}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial
          color="white"
          transparent
          opacity={0.001}
        />
      </mesh>
    </RigidBody>
  );
}


