import React,{useState, useRef, useEffect} from 'react';
import * as THREE from "three";
import Movements from "../modules/movement.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter';
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader";
import { saveAs } from 'file-saver';

// Models Urls
import modelUrl from "../assests/model/Store_OneWayX_3DEvn_v2.glb";
import env1 from "../assests/images/Sky_Dome_equirectangular-jpg_pink_sky_1773824017_10340800.hdr";
import model1 from "../assests/model/model1.glb";
import model2 from "../assests/model/model2.glb";
import model3 from "../assests/model/model3.glb";
import model4 from "../assests/model/model4.glb";
import model5 from "../assests/model/model5.glb";

function ThreeTemplate({products}) {
  const a = [];
  // let modelPaths = [];
  // products.forEach((product, index) => {
  //   console.log(product.product_model_url);
  //   modelPaths.push(product.product_model_url);
  // });
   console.log(products);
    const modelPaths = [model1, model2, model3, model4, model5];
    const modelLocation = [
      {x: 0.036650125948103136, y: 0.16322276459578058, z : 0.8863752499278253},
      {x: 0.14734996861001004, y: 0.16322276459578058, z: 0.758415586405675},
      {x: -0.11992644226461331, y: 0.16322276459578058, z: 0.798321474132721},
      {x: -0.0391714135680086, y: 0.16322276459578058, z: 0.7367106767394634},
      {x: 0.267997768351035, y: 0.16322276459578058, z: 0.7440854528096504}
    ]
    const containerRef = useRef();
    const modelsRef = useRef([]);
    var lightColor = "#fcb69f";
    var materialColor = "#ffffff";
    var materialMetal = 0.0;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        45,
        window.innerWidth / window.innerHeight,
        .001,
        1000
    )
    camera.position.set(.04, 0.27, 1.5);
    camera.fov = 2* Math.atan(36 / (2 * 50)) * (180 / Math.PI);

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);

    useEffect(() => {
        var container = containerRef.current;
        if (containerRef.current) {
            containerRef.current.appendChild(renderer.domElement);
        }

        Lights();
        Enviroment();
        loadProducts();
        SceneModel();
        logoScreen();

        const animate = () => {
            requestAnimationFrame(animate);
            Movement();
            animateProducts();
            renderer.render(scene, camera);
        };
      //   const loader = new GLTFLoader();
      //   loader.load(
      //     'https://conceptstorebucket.s3.amazonaws.com/appzlogic/sandbox-products/3d/model5.glb',
      //     function (gltf) {
      //         scene.add(gltf.scene);
      //         console.log('added');
      //     },
      //     undefined,
      //     function (error) {
      //         console.error(error);
      //     }
      // );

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

    function Lights() {      
        if(lightColor !== '#ffffff'){
          var pointLight = new THREE.PointLight(lightColor, 5);
          pointLight.position.set(2, 0.1, 4);
          scene.add(pointLight);
          a.push(pointLight);
          var pointLight2 = new THREE.PointLight(lightColor, 5);
          pointLight2.position.set(-1.5, 0.1, 4);
          scene.add(pointLight2);
          a.push(pointLight2);
        }

        var pointLight3 = new THREE.DirectionalLight(lightColor, 2);
        pointLight3.position.set(400, 10, 400);
        scene.add(pointLight3);
        a.push(pointLight3);

        const ambientLight = new THREE.AmbientLight(lightColor, 2);
        scene.add(ambientLight);
        a.push(ambientLight);
    }

    function Enviroment() {
        const hdrLoader = new RGBELoader();
        hdrLoader.load( env1, (texture) => {    
            const pmremGenerator = new THREE.PMREMGenerator(renderer);
            pmremGenerator.compileEquirectangularShader();
            const envMap = pmremGenerator.fromEquirectangular(texture).texture;
            scene.environment = envMap;    
            const backgroundMaterial = new THREE.MeshBasicMaterial({ map: texture, side: THREE.BackSide });
            const backgroundGeometry = new THREE.SphereGeometry(100, 32, 32); // Adjust radius as needed
            const backgroundMesh = new THREE.Mesh(backgroundGeometry, backgroundMaterial);
            scene.add(backgroundMesh);
            pmremGenerator.dispose();
        });
    }

    function SceneModel(){
        const loader = new GLTFLoader();
        const dracoLoader = new DRACOLoader();
        dracoLoader.setDecoderPath(
          "https://www.gstatic.com/draco/versioned/decoders/1.5.7/"
        );
        dracoLoader.setDecoderConfig({ type: "js" });
        loader.setDRACOLoader(dracoLoader);    
        loader.load( modelUrl , (gltf) => {
            const desiredSize = 3;
            const boundingBox = new THREE.Box3().setFromObject(gltf.scene);
            const scaleFactor =  desiredSize / boundingBox.getSize(new THREE.Vector3()).length();
            gltf.scene.scale.set(scaleFactor, scaleFactor, scaleFactor);
            gltf.scene.traverse((child) => {
              if (child.isMesh) {
                child.castShadow = true;
                if (child.name === "Ground_Stand_LOGO_Plane") {
                  child.visible = false;
                }
                child.receiveShadow = true;
                if (child.name === "Mesh010_2" || child.name === "Mesh010") {
                  child.material.map = null;
                  child.material.color.set(materialColor);                 
                  child.material.metalness = materialMetal;
                  child.material.roughness = 0.4;                  
                }
              }
            });
            gltf.scene.position.set(0, 0, 0.8);
            scene.add(gltf.scene);
            a.push(gltf.scene);
          },
          () => {},
          (error) => {
            console.error(error);
          }
        );
    }

    function logoScreen(){
        const logoGeometry = new THREE.BoxGeometry(0.23, 0.05, 0.005);
        let logoMaterial;
        var src = 'data:image/png;base64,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';
        let logoTexture = new THREE.TextureLoader().load(src);
        logoTexture.wrapS = THREE.RepeatWrapping;
        logoTexture.wrapT = THREE.RepeatWrapping;
        logoTexture.repeat.set(1, 1);
        if (src !== "") {
            logoMaterial = new THREE.MeshBasicMaterial({
                map: logoTexture,
                transparent: true,
            });
        } 
        else {
            logoMaterial = new THREE.MeshPhongMaterial({
                color: 0xe6aaa5,
                transparent: true,
                opacity: 0,
                shadowSide: THREE.DoubleSide,
            });
            }
        const logoMesh = new THREE.Mesh(logoGeometry, logoMaterial);
        scene.add(logoMesh);
        logoMesh.receiveShadow = true;
        logoMesh.castShadow = true;
        logoMesh.position.set(0.055, 0.4625, -0.022);
    }

    function loadProducts(){
      const loader = new GLTFLoader();
      modelPaths.forEach((path, index) => {
        loader.load(path, (gltf) => {
          const desiredSize = 0.07;
          const boundingBox = new THREE.Box3().setFromObject(gltf.scene);
          const scaleFactor =
            desiredSize / boundingBox.getSize(new THREE.Vector3()).length();
          gltf.scene.scale.set(scaleFactor, scaleFactor, scaleFactor);
          gltf.scene.position.set(modelLocation[index].x, modelLocation[index].y, modelLocation[index].z);
          gltf.scene.userData.draggable = true;
          gltf.scene.userData.name = `model${index + 1}`;
          modelsRef.current[index] = gltf.scene;
          scene.add(gltf.scene);
        });
      });
    }
    function animateProducts(){
      if(modelsRef.current.length > 0){
        let models = modelsRef.current;   
        models.forEach((model, index) => {
          model.rotation.y += 0.0032;
        });
      }
    }

    function download() {
      const exporter = new GLTFExporter();
      exporter.parse(
        a,
        function (gltfJson) {
          console.log(gltfJson);
          const jsonString = JSON.stringify(gltfJson);
          console.log(jsonString);
    
          // The following doesn't seem to work due to iframe sandboxing.
          // But please save the gltf json from the Console to obtain the file.
          const blob = new Blob([jsonString], { type: "application/json" });
          saveAs(blob, "colored-square.glb");
          console.log("Download requested");
        },
        { binary: true }
      );
    }

  return (
    <div>      
       <div
          ref={containerRef}
          style={{ height: "100%" , overflow: "hidden" }}
        ></div>
         <button id='export' onClick={download}>Export Cube</button>
    </div>
  )
}

export default ThreeTemplate
