import { useEffect, useRef } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';


export default function CameraController({ shouldAnimate }) {
  const { gl, camera, scene } = useThree();
  const isAnimating = useRef(false);
  const targetLookAt = useRef(new THREE.Vector3(-9.1, 3.85, 1.77));
  const mousePosition = useRef(new THREE.Vector2(0, 0));
  const velocity = useRef(new THREE.Vector2(0, 0));
  const dampingFactor = 0.9; // Damping factor for smooth slowing down
  const accelerationFactor = 0.02; // Acceleration factor for responsiveness
  const deadZoneSize = 0.1; // Define the size of the dead zone as a percentage of screen width/height

  const raycaster = useRef(new THREE.Raycaster());

  useEffect(() => {
    if (camera) {
      // Set initial camera position and look at the target
      camera.position.set(-7, 3, -10);
      camera.lookAt(-9.1, 3.85, 1.77);
      camera.updateProjectionMatrix();
    }
  }, [camera]);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const rect = gl.domElement.getBoundingClientRect();
      mousePosition.current.x = (event.clientX - rect.left) / rect.width * 2 - 1;
      mousePosition.current.y = -((event.clientY - rect.top) / rect.height * 2 - 1);
    };

    if (shouldAnimate && camera) {
      isAnimating.current = true;

      const finalPosition = { x: -7, y:  3, z: -10 };

      const timeline = gsap.timeline({
        onUpdate: () => {
          camera.updateProjectionMatrix();
        },
        onComplete: () => {
          isAnimating.current = false;
          camera.lookAt(targetLookAt.current);
          document.addEventListener('mousemove', handleMouseMove);
        },
      });

      // Animate the camera position
      timeline.to(camera.position, {
        duration: 2,
        x: finalPosition.x,
        y: finalPosition.y,
        z: finalPosition.z,
        ease: 'power2.out',
        onUpdate: () => {
          const currentPos = new THREE.Vector3(
            camera.position.x,
            camera.position.y,
            camera.position.z
          );
          const targetQuat = new THREE.Quaternion().setFromRotationMatrix(
            new THREE.Matrix4().lookAt(currentPos, targetLookAt.current, new THREE.Vector3(0, 1, 0))
          );
          camera.quaternion.slerp(targetQuat, 0.1);
        },
      });
    }

    return () => {
      gsap.killTweensOf(camera.position);
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [shouldAnimate, camera, gl.domElement]);

  useFrame(() => {
    if (!isAnimating.current) {
      const { x, y } = mousePosition.current;

      // Calculate the dead zone bounds
      const deadZoneMinX = -deadZoneSize;
      const deadZoneMaxX = deadZoneSize;
      const deadZoneMinY = -deadZoneSize;
      const deadZoneMaxY = deadZoneSize;

      // Calculate the velocity based on mouse position
      if (x < deadZoneMinX) {
        velocity.current.x = (x + deadZoneSize) * accelerationFactor;
      } else if (x > deadZoneMaxX) {
        velocity.current.x = (x - deadZoneSize) * accelerationFactor;
      } else {
        velocity.current.x = 0;
      }

      if (y < deadZoneMinY) {
        velocity.current.y = (y + deadZoneSize) * accelerationFactor;
      } else if (y > deadZoneMaxY) {
        velocity.current.y = (y - deadZoneSize) * accelerationFactor;
      } else {
        velocity.current.y = 0;
      }

      // Apply damping to the velocity
      velocity.current.x *= dampingFactor;
      velocity.current.y *= dampingFactor;

      // Update camera rotation based on velocity
      camera.rotation.order = 'YXZ';
      camera.rotation.y -= velocity.current.x; // Yaw (horizontal rotation)
      camera.rotation.x += velocity.current.y; // Pitch (vertical rotation) - INVERTED HERE

      // Clamp the pitch rotation
      camera.rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, camera.rotation.x));
    }

    // Update the raycaster direction based on the camera
    raycaster.current.setFromCamera(mousePosition.current, camera);

    // Get the list of objects the raycaster intersects
    const intersects = raycaster.current.intersectObjects(scene.children, true);

    if (intersects.length > 0) {
      console.log('Looking at:', intersects[0].object);
    }
  });

  return (
    <perspectiveCamera
      fov={75}
      aspect={gl.domElement.clientWidth / gl.domElement.clientHeight}
      near={0.1}
      far={200}
    />
  );
}
