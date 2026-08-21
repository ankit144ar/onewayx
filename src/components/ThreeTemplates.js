import React, { useState, useRef, useEffect } from "react";
import * as THREE from "three";
import Movements from "../modules/movement.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader";
import { VideoTexture } from 'three';

// Models Urls
import env1 from "../assests/images/Sky_Dome_equirectangular-jpg_pink_sky_1773824017_10340800.hdr";
import Card from "./Card.js";
import model1 from "../assests/model/model1.glb";
import model2 from "../assests/model/model2.glb";
import model3 from "../assests/model/model3.glb";
import model4 from "../assests/model/model4.glb";
import model5 from "../assests/model/model5.glb";
import Spinner from "./Spinner.js";

function ThreeTemplates(props) {
  const [productVal, setProducts] = useState(props.products);
  const [openCard, setCard] = useState(false);
  const [cardData, setCardData] = useState(null);
  const [isLoading, setLoading] = useState(true);
  let modelPaths = [model1, model2, model3, model4, model5];
  // let modelPaths = [];

  // productVal.env_product_mappings.forEach((product, index) => {
  //   console.log(product.brand_product_masters[0].product_3D_model_url);
  //   modelPaths.push(product.brand_product_masters[0].product_3D_model_url);
  // });

  const modelLocation = [
    { x: 0.036650125948103136, y: 0.16322276459578058, z: 0.8863752499278253 },
    { x: 0.14734996861001004, y: 0.16322276459578058, z: 0.758415586405675 },
    { x: -0.11992644226461331, y: 0.16322276459578058, z: 0.798321474132721 },
    { x: -0.0391714135680086, y: 0.16322276459578058, z: 0.7367106767394634 },
    { x: 0.267997768351035, y: 0.16322276459578058, z: 0.7440854528096504 },
  ];
  const containerRef = useRef();
  const modelsRef = useRef([]);
  const scene = new THREE.Scene();
  const productData = [];
  const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.001,
    1000
  );
  camera.position.set(0.04, 0.27, 1.5);
  camera.fov = 2 * Math.atan(36 / (2 * 50)) * (180 / Math.PI);

  const renderer = new THREE.WebGLRenderer();
  renderer.setSize(window.innerWidth, window.innerHeight);

  useEffect(() => {
    console.log("data setting done");
    console.log(productVal);
    console.log("data setting end");
  }, [productVal]);

  useEffect(() => {
    var container = containerRef.current;
    if (containerRef.current) {
      containerRef.current.appendChild(renderer.domElement);
    }
    var lights =
      productVal.selected_ext_setting === "Bright" ? "#ffffff" : "#D4AF37";
    const ambientLight = new THREE.AmbientLight(lights, 2);
    scene.add(ambientLight);

    Enviroment();
    loadProducts();
    SceneModel();

    const animate = () => {
      requestAnimationFrame(animate);
      Movement();
      animateProducts();
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      container.removeChild(renderer.domElement);
    };
  }, []);

  function Movement() {
    var player = { speed: 0.01, turnSpeed: Math.PI * 0.01 };
    if (Movements.isPressed(38)) {
      camera.rotation.x = 0;
      camera.position.x -= Math.sin(camera.rotation.y) * player.speed;
      camera.position.z -= Math.cos(camera.rotation.y) * player.speed;
    }
    if (Movements.isPressed(40)) {
      camera.rotation.x = 0;
      camera.position.x += Math.sin(camera.rotation.y) * player.speed;
      camera.position.z += Math.cos(camera.rotation.y) * player.speed;
    }
    if (Movements.isPressed(37)) {
      camera.rotation.y += player.turnSpeed;
    }
    if (Movements.isPressed(39)) {
      camera.rotation.y -= player.turnSpeed;
    }
    if (camera.position.z <= 0) {
      camera.position.z = 0;
    }
    if (camera.position.z >= 1.5) {
      camera.position.z = 1.5;
    }
    if (camera.position.x >= 0.53) {
      camera.position.x = 0.53;
    }
    if (camera.position.x <= -0.4) {
      camera.position.x = -0.4;
    }
  }

  function Enviroment() {
    const hdrLoader = new RGBELoader();
    hdrLoader.load(env1, (texture) => {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      pmremGenerator.compileEquirectangularShader();
      const envMap = pmremGenerator.fromEquirectangular(texture).texture;
      scene.environment = envMap;
      const backgroundMaterial = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.BackSide,
      });
      const backgroundGeometry = new THREE.SphereGeometry(100, 32, 32);
      const backgroundMesh = new THREE.Mesh(
        backgroundGeometry,
        backgroundMaterial
      );
      scene.add(backgroundMesh);
      pmremGenerator.dispose();
    });
  }

  function SceneModel() {
    const loader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(
      "https://www.gstatic.com/draco/versioned/decoders/1.5.7/"
    );
    dracoLoader.setDecoderConfig({ type: "js" });
    loader.setDRACOLoader(dracoLoader);
    loader.load(
      productVal.selected_ext_setting,
      (gltf) => {
        const desiredSize = 3;
        const boundingBox = new THREE.Box3().setFromObject(gltf.scene);
        const scaleFactor =
          desiredSize / boundingBox.getSize(new THREE.Vector3()).length();
        gltf.scene.scale.set(scaleFactor, scaleFactor, scaleFactor);
        if(productVal.campaign_type !== 'image')
        gltf.scene.traverse((child) => {
          if (child.isMesh) {
            if (child.name === "Screen") {
              const video = document.createElement('video');
              video.src = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
              video.crossOrigin = 'anonymous';
              video.loop = true;
              video.muted = true; 
              video.play();
              const texture = new VideoTexture(video);
              texture.minFilter = THREE.LinearFilter;
              texture.magFilter = THREE.LinearFilter;
              child.material.map = texture;
            }           
          }           
        });
        gltf.scene.position.set(0, 0, 0);
        scene.add(gltf.scene);
        console.log(gltf.scene);
        setLoading(false);
      },
      () => {},
      (error) => {
        console.error(error);
      }
    );
  }

  function loadProducts() {
    const loader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(
      "https://www.gstatic.com/draco/versioned/decoders/1.5.7/"
    );
    dracoLoader.setDecoderConfig({ type: "js" });
    loader.setDRACOLoader(dracoLoader);
    modelPaths.forEach((path, index) => {
      loader.load(path, (gltf) => {
        const desiredSize = 0.07;
        const boundingBox = new THREE.Box3().setFromObject(gltf.scene);
        const scaleFactor =
          desiredSize / boundingBox.getSize(new THREE.Vector3()).length();
        gltf.scene.scale.set(scaleFactor, scaleFactor, scaleFactor);
        gltf.scene.position.set(
          modelLocation[index].x,
          modelLocation[index].y,
          modelLocation[index].z
        );
        gltf.scene.userData.name = `${index + 1}`;
        gltf.scene.name = `${index + 1}`;
        modelsRef.current[index] = gltf.scene;
        scene.add(gltf.scene);
        productData.push(gltf.scene);
      });
    });
  }

  function animateProducts() {
    if (modelsRef.current.length > 0) {
      let models = modelsRef.current;
      models.forEach((model, index) => {
        model.rotation.y += 0.0032;
      });
    }
  }

  function cartPopup(event) {
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(productData, true);
    intersects.forEach((intersect) => {
      const product = intersect.object;
      var str = product.parent.name;
      var num = str.charAt(str.length - 1);
      setCardData(
        productVal.env_product_mappings[num - 1].brand_product_masters[0]
      );
      setCard(true);
    });
  }
  renderer.domElement.addEventListener("click", cartPopup);

  const handlePopup = (data) => {
    setCard(false);
  };
  return (
    <div>
      {openCard && <Card data={cardData} closePopup={handlePopup} />}
      <div className={isLoading ? `loadingTab` : ``}>
        {isLoading && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <Spinner/>
          </div>
        )}
        <div className={openCard ? 'blurred' : ''}
          ref={containerRef}
          style={{ height: "100%", overflow: "hidden" }}
        ></div>
      </div>
    </div>
  );
}

export default ThreeTemplates;
