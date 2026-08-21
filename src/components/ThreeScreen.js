import React,{useRef, useEffect, useState} from 'react';
import { ReactComponent as LogoIcon } from "../assests/svg/logo-icon.svg";
import { ReactComponent as ColorIcon } from "../assests/svg/color-icon.svg";
import { ReactComponent as TextureIcon } from "../assests/svg/texture-icon.svg";
import { ReactComponent as LightingIcon } from "../assests/svg/lighting-icon.svg";
import { ReactComponent as CheckIcon } from "../assests/svg/check-icon.svg";
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader';
import { useDropzone } from "react-dropzone";
import { DragControls } from 'three/addons/controls/DragControls.js';
import "./Threetest.scss";
import CongratulationDialog from "./dialog/CongratulationDialog.jsx";
import Product1 from "../assests/images/product-1.png";
import Product2 from "../assests/images/product-2.png";
import Product3 from "../assests/images/product-3.png";
import Product4 from "../assests/images/product-4.png";
import Product5 from "../assests/images/product-5.png"; 



import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader";
import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls';
import Movements from "../modules/movement.js";
import { RectAreaLightHelper } from "three/addons/helpers/RectAreaLightHelper.js";
import modelUrl from "../assests/model/Store_OneWayX_3DEvn_v2.glb";
import env1 from "../assests/images/sunset.hdr";
import env2 from "../assests/images/solitude_night.hdr";
import model1 from "../assests/model/model1.glb";
import model2 from "../assests/model/model2.glb";
import model3 from "../assests/model/model3.glb";
import model4 from "../assests/model/model4.glb";
import model5 from "../assests/model/model5.glb";
import EmailDialog from './dialog/EmailDialog.jsx';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
function ThreeScreen() {
  const containerRef = useRef();
  const nameRef = useRef(null);
  const modelsRef = useRef([]);
  const modelsLengthRef = useRef([]);
  const videoRef = useRef(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [logoName, setLogoName] = useState('');
  const [fileName,setFileName] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [openEmailDialog, setOpenEmailDialog]= useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { acceptedFiles, getRootProps, getInputProps, isDragActive } = useDropzone();
  const [roomComponents,setRoomComponents] = useState({
    imgSrc : '',
    fileSrc : '',
    fileType : '',
    lightIntensity: "50",
    color: "#FFFFFF",
    matTexture: "1",
    bright: 'true',
  });
  const [selectComponents,setSelectComponents] = useState({
    imgSrc : '',
    fileSrc : '',
    fileType : '',
    lightIntensity: "50",
    color: "#FFFFFF",
    matTexture: "1",
    bright: 'true',
  });
  const [isMinimise,setIsMinimise]= useState(false);
  useEffect(() => {console.log(selectComponents)},[selectComponents])
  useEffect(() => {
    // Create the scene, camera, and renderer
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.001, 1000);
    const renderer = new THREE.WebGLRenderer();   
    var container = containerRef.current;
    var collisionObjects = [];

    // Set up camera position
    camera.position.set(0.04,.27,1.5);
    camera.fov = 2 * Math.atan(36 / (2 * 50)) * (180 / Math.PI);

    // Set up enviroment
    const hdrLoader = new RGBELoader();
    hdrLoader.setDataType(THREE.HalfFloatType);
    hdrLoader.load((roomComponents.bright === 'true')? env1 : env2, (texture) => {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      pmremGenerator.compileEquirectangularShader();
      const envMap = pmremGenerator.fromEquirectangular(texture).texture;
      scene.environment = envMap;
      pmremGenerator.dispose();
    });    


    //point Light
    var pointLight = new THREE.PointLight(0xffffff, 5); // Color, Intensity
    pointLight.position.set(2, .10, 4); // Set the position of the light
    scene.add(pointLight);

    //Set up Ambient Light
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    // Setting up the main model
    const loader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(
      "https://www.gstatic.com/draco/versioned/decoders/1.5.7/"
    );
    dracoLoader.setDecoderConfig({ type: "js" });
    loader.setDRACOLoader(dracoLoader);

    loader.load(
      modelUrl,(gltf) => {
        const desiredSize = 3;
        const boundingBox = new THREE.Box3().setFromObject(gltf.scene);
        const scaleFactor = desiredSize / boundingBox.getSize(new THREE.Vector3()).length();
        gltf.scene.scale.set(scaleFactor , scaleFactor, scaleFactor  );
        gltf.scene.traverse((child) => {
          if (child.isMesh) {
            collisionObjects.push(child);
            child.castShadow = true;
            if(child.name === "Ground_Stand_LOGO_Plane"){
              child.visible = false;
            }
            if (child.name === "Table_Top"){
              child.userData.ground = true;
            }
            child.receiveShadow = true;
            if ((child.name === "Mesh010_2") || (child.name === "Mesh010")) {
              child.material.map = null;
              child.material.color.set(roomComponents.color);
              if (roomComponents.matTexture === "1") {
                child.material.metalness = 0;
                child.material.roughness = 0.4;
              } else if (roomComponents.matTexture === "2") {
                child.material.metalness = .7;
                child.material.roughness = 0.4;
              }
            }
          }
        });
        gltf.scene.position.set(0,0,.8);
        console.log(gltf.scene);
         scene.add(gltf.scene);
         
         setIsLoading(false);
      },
      () => {
      },
      (error) => {
        console.error(error);
      }
    );

    //Set up video/Image screen
    const screeenGeometry = new THREE.BoxGeometry(0.445, 0.225, 0.001);
    let screenMaterial;
    if (roomComponents.fileSrc !== '') {
        if (roomComponents.fileType === 'video') {
          videoRef.current.src = roomComponents.fileSrc;
          videoRef.current.loop = true;
          videoRef.current.mute = true;
          videoRef.current.play();
          let video = document.getElementById("video");
          const vidTexture = new THREE.VideoTexture(video);
          vidTexture.minFilter = THREE.LinearFilter;
          vidTexture.magFilter = THREE.LinearFilter;
          screenMaterial = new THREE.MeshBasicMaterial({
            map: vidTexture,
            side: THREE.FrontSide,
            toneMapped: false,
          });
      } else {
        let screenTexture = new THREE.TextureLoader().load(roomComponents.fileSrc);
        screenMaterial = new THREE.MeshBasicMaterial({
          map: screenTexture
        });
      }
    } else {
      screenMaterial = new THREE.MeshBasicMaterial({
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
      });
    }
    const screenMesh = new THREE.Mesh(screeenGeometry , screenMaterial);
    scene.add(screenMesh);
    collisionObjects.push(screenMesh);
    screenMesh.position.set(0.057, 0.3, -0.0225);

    //set wall
    const wallGeometry = new THREE.BoxGeometry(1.4,0.8,.01);
    const wallMaterial = new THREE.MeshPhongMaterial({
      color:0xE5ADA1,
      shadowSide: THREE.DoubleSide, 
  });
  const wallMesh = new THREE.Mesh(wallGeometry, wallMaterial);
  //scene.add(wallMesh);
  wallMesh.position.set(.15,0.35,1.25);
  console.log(camera.position);
    //Set screen for logo
    const logoGeometry = new THREE.BoxGeometry(0.23, 0.05, 0.005);
    let logoMaterial;
    let logoTexture = new THREE.TextureLoader().load(roomComponents.imgSrc);
    if (roomComponents.imgSrc !== '') {
      logoMaterial = new THREE.MeshBasicMaterial({ map: logoTexture , transparent: true  });
    } else {
      logoMaterial = new THREE.MeshPhongMaterial({
        color:0xE6AAA5,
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

    //Set up product models
    const modelPaths = [model1 , model2 , model3 , model4 , model5];
    modelPaths.forEach((path, index) => {
      loader.load(path, (gltf) => {        
        const desiredSize = 0.06;
        const boundingBox = new THREE.Box3().setFromObject(gltf.scene);
        const scaleFactor = desiredSize / boundingBox.getSize(new THREE.Vector3()).length();
        gltf.scene.scale.set(scaleFactor , scaleFactor , scaleFactor );       
        var length = boundingBox.getSize(new THREE.Vector3()).length();
        gltf.scene.position.set(  100,  100,  100);
        gltf.scene.userData.draggable = true;
        gltf.scene.userData.name = `model${index+1}`;
        modelsLengthRef.current[index] = length; 
        modelsRef.current[index] = gltf.scene; 
        collisionObjects.push(gltf.scene);      
        scene.add(gltf.scene);
      });
    });

    // Set up renderer and add it to the container    
    renderer.setSize(window.innerWidth, window.innerHeight);
    containerRef.current.appendChild(renderer.domElement);

    //raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let xDrag,yDrag,zDrag;
      
    const onMouseMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(scene.children);
      const abcIntersects = intersects.filter(intersect => intersect.object.name === "Table_Top");
      if (abcIntersects.length > 0) {
        [xDrag,yDrag,zDrag] = intersects[0].point;
        console.log(intersects[0].point);
        //intersects[0].object.material.color.set(0xff0000);
      }
      else{
        [xDrag,yDrag,zDrag] =[ 0.04347243041964999,  0.16322276459578058,  0.8132767067535347];
      }
    };

    const onMouseUp = () => {
      setTimeout(function() {
        xDrag =100;
        yDrag = 100;
        zDrag = 100;
      }, 1);
    }
    window.addEventListener("mousedown",onMouseUp, false);
    window.addEventListener("dragend",onMouseMove, false);


     // Add pointer controls 
     var controls = new PointerLockControls(camera, renderer.domElement);
     scene.add(controls.getObject());
     console.log("Pointer controls added.");

     // Event listener to lock pointer on click
     var element = document.body;
     element.addEventListener('dblclick', function () {
         controls.lock();
         console.log("Pointer locked.");
     });

     document.body.addEventListener('mouseup', function () {
      controls.unlock();
      console.log("Pointer locked.");
  });

     // Keyboard input for camera movement
     var moveForward = false;
     var moveBackward = false;
     var moveLeft = false;
     var moveRight = false;
     var onKeyDown = function (event) {
         switch (event.keyCode) {
             case 87: // W
                 moveForward = true;
                 break;
             case 65: // A
             moveLeft = true;
                 break;
             case 83: // S
             moveBackward = true;
                 break;
             case 68: // D
             moveRight = true;
                 break;
         }
     };

     var onKeyUp = function (event) {
         switch (event.keyCode) {
             case 87: // W
                 moveForward = false;
                 break;
             case 65: // A
             moveLeft = false;
                 break;
             case 83: // S
                 moveBackward = false;
                 break;
             case 68: // D
             moveRight = false;
                 break;
         }
     };

     document.addEventListener('keydown', onKeyDown, false);
     document.addEventListener('keyup', onKeyUp, false);

    //Avoid Collision
    const direction = new THREE.Vector3();


    // Animation function
    const animate = () => {
       requestAnimationFrame(animate);
       var moveSpeed = 0.01;

      // raycaster.ray.origin.copy(controls.getObject().position);
      //   // Get the direction the camera is facing
      // var direction = new THREE.Vector3();
      // controls.getDirection(direction);

      // // Set the direction of the raycaster
      // raycaster.ray.direction.copy(direction);

      // // Check for intersections in the forward direction
      // var forwardIntersections = raycaster.intersectObjects(collisionObjects);
      // var isForwardColliding = forwardIntersections.length > 0;

      // // Check for intersections in the backward direction
      // raycaster.ray.direction.negate(); // Reverse direction
      // var backwardIntersections = raycaster.intersectObjects(collisionObjects);
      // var isBackwardColliding = backwardIntersections.length > 0;

       
      //  if(isForwardColliding){
      //   if (moveForward){
      //     console.log(isForwardColliding);
      //     controls.moveForward(moveSpeed);
      //   }
      //  }
      // //  if (isForwardColliding && !isBackwardColliding) {
      // //     console.log(isBackwardColliding);
      // //      console.log('front collided move back');
      // //      if (moveForward){
      // //       controls.moveForward(moveSpeed);
      // //     }
      // //     if(moveBackward){
      // //       controls.moveForward(-moveSpeed);
      // //     }
      // //     if(moveLeft){
      // //       controls.moveRight(-moveSpeed);
      // //     }
      // //     if(moveRight){
      // //       controls.moveRight(moveSpeed);
      // //     }
      // //  }
      // //  else if (!isForwardColliding && isBackwardColliding) {
      // //   console.log(isBackwardColliding);
      // //   console.log('back collided move front');
      // //      if (moveForward){
      // //       controls.moveForward(moveSpeed);
      // //     }
      // //     if(moveBackward){
      // //       controls.moveForward(-moveSpeed);
      // //     }
      // //     if(moveLeft){
      // //       controls.moveRight(-moveSpeed);
      // //     }
      // //     if(moveRight){
      // //       controls.moveRight(moveSpeed);
      // //     }
      // //  }
      //  else{
      //   // if (moveForward){
      //   //   controls.moveForward(moveSpeed);
      //   // }
      //   if(moveBackward){
      //     controls.moveForward(-moveSpeed);
      //   }
      //   if(moveLeft){
      //     controls.moveRight(-moveSpeed);
      //   }
      //   if(moveRight){
      //     controls.moveRight(moveSpeed);
      //   }
      //  }
      

      raycaster.setFromCamera({ x: 0, y: 0.1 }, camera);
      const intersects = raycaster.intersectObjects(scene.children);

      if (intersects.length > 0) {
          if( intersects[0].distance > 0.01){ 
            console.log(intersects[0])
            if (moveForward){
              controls.moveForward(moveSpeed);
            }
          }
        }


        const name = nameRef.current;
        let modelsLength,models;
        if(modelsLengthRef.current.length > 0){
          modelsLength  = modelsLengthRef.current;
        }
        if(modelsRef.current.length>0){
          models = modelsRef.current;
        }
        if((modelsLengthRef.current.length > 0) && (modelsRef.current.length>0 ) ){
        models.forEach((model, index) => {
          if (name === `model${index + 1}`) {
            if(xDrag !== 100){
              model.position.set(xDrag, yDrag, zDrag); 
            };                
          } 
        });
      };  

    // Render the scene
      renderer.render(scene, camera);
    };

    // Start the animation loop
    animate();

    // Cleanup: Remove the renderer when the component unmounts
    return () => {     
      container.removeChild(renderer.domElement);
    };
  }, [roomComponents]);  

  const handleDrop1 = (acceptedFiles) => {
    const file = acceptedFiles[0];
    var fileN = file.name; 
    let lastIndex = fileN.lastIndexOf(".");
    let fileExtension = fileN.slice(lastIndex + 1);
    let shortenedName = fileN.slice(0, Math.min(3, fileN.length));
    let newFile;
    if( Math.min(4, (fileN.length - fileExtension.length - 1)) >3 ){
      newFile = shortenedName + "..." + fileExtension;
    }
    else{
      newFile = shortenedName + '.' + fileExtension;
    }
    setLogoName(newFile);
    const imageUrl = URL.createObjectURL(file);
    selectComponents.imgSrc = imageUrl;
  };
  const handleDrop2 = (acceptedFiles) => {
    const file = acceptedFiles[0];
    var fileN = file.name; 
    let lastIndex = fileN.lastIndexOf(".");
    let fileExtension = fileN.slice(lastIndex + 1);
    let shortenedName = fileN.slice(0, Math.min(3, fileN.length));
    let newFile;
    if( Math.min(4, (fileN.length - fileExtension.length - 1)) >3 ){
      newFile = shortenedName + "..." + fileExtension;
    }
    else{
      newFile = shortenedName + '.' + fileExtension;
    }
    setFileName(newFile);
    const fileType = file.type.startsWith('image/') ? 'image' : 'video';
    const fileUrl = URL.createObjectURL(file);
    selectComponents.fileSrc = fileUrl;
    selectComponents.fileType = fileType;
  };
  const dropzone1 = useDropzone({
    onDrop: handleDrop1,
    accept: 'image/*',
    multiple: false,
  });

  const dropzone2 = useDropzone({
    onDrop: handleDrop2,
    accept: 'image/*,video/*',
    multiple: false,
  });

  const handleStep = (event) => {
    event.preventDefault();
    setIsLoading(true);
    setCompletedSteps(prevValue => {
      return [currentStep, ...prevValue]
    });
    if(currentStep != 4){
      setCurrentStep(currentStep + 1);
      const { imgSrc, fileSrc, fileType, lightIntensity, color, matTexture } = selectComponents;
      setRoomComponents({ imgSrc, fileSrc, fileType, lightIntensity, color, matTexture});
    } else{
      setIsLoading(false);
      setOpenDialog(true);
    }
  };


  const handleRoom = (event) => {
    const { name, value } = event.target;
    setSelectComponents({ ...selectComponents, [name]: value });
  };

  const handleImageClick = (modelName) => {
    nameRef.current = modelName;
  };  
  var rootElement = document.getElementById("root");
  if(openDialog || openEmailDialog){
    rootElement.classList.add("blurred-background");
  } else{
    rootElement.classList.remove("blurred-background");  
  }

  function handleClose(event){
    if(event){
      setOpenEmailDialog(true);  
    }
  }
  
  let toggleButton= <KeyboardArrowDownIcon onClick={onToggleMinimise}></KeyboardArrowDownIcon>;
  if(isMinimise){
    toggleButton= <KeyboardArrowUpIcon onClick={onToggleMinimise}></KeyboardArrowUpIcon>;
  }
  function onToggleMinimise(){
    setIsMinimise(prevValue=>!prevValue)
  }
    return (
    
    <div>  
    <div
      className={isLoading ? `loadingTab` : ``}
      style={{ width: "100%", height: "100%", position: "relative" }}
    >
      {isLoading && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "white",
            fontSize: "24px",
            fontWeight: "bold",
          }}
        >
          Loading...
        </div>
      )}
      <div ref={containerRef} style={{height : '100%' , overflow: 'hidden'}}></div>
    </div>
    <video
      id="video"
      ref={videoRef}
      style={{ display: "none" }}
      muted
      loop
      autoPlay
    />
    <div className={`custom-create-section`}  style={{    position: 'fixed',
    bottom: '0',    left: '50%',
    transform:'translateX(-50%)',
    overflow:'hidden',
    height:`${isMinimise? '2rem':'auto'} `,
    width: 'max-content',
    padding:' 0'}}>
        <div className='minimise-tray'>
          <div>
            {toggleButton}
          </div>
        </div>
      <div className="custom-create-container">
        <div className="create-stepper-container">
          <button
            className={`${
              currentStep === 1
                ? `active-stepper`
                : completedSteps.includes(1)
                ? `complete-stepper`
                : ``
            } custom-stepper-button `}
            onClick={() => {
              setCurrentStep(1);
            }}
          >
            <div className="stepper-button-title">
              Add Your Logo
              {completedSteps.includes(1) && <CheckIcon className="stepper-check-icon" />}
            </div>
          </button>
          <button
            className={`${
              currentStep === 2
                ? `active-stepper`
                : completedSteps.includes(2)
                ? `complete-stepper`
                : ``
            } custom-stepper-button `}
            onClick={() => {
              setCurrentStep(2);
            }}
          >
            <div className="stepper-button-title">Add Your Campaign</div>
            <div className="stepper-button-subTitle">Image or Video</div>
          </button>
          <button
            className={`${
              currentStep === 3
                ? `active-stepper`
                : completedSteps.includes(3)
                ? `complete-stepper`
                : ``
            } custom-stepper-button `}
            onClick={() => {
              setCurrentStep(3);
            }}
          >
            <div className="stepper-button-title">
              Customise The Environment
              {completedSteps.includes(3) && <CheckIcon className="stepper-check-icon" />}
            </div>
          </button>
          <button
            className={`${
              currentStep === 4
                ? `active-stepper`
                : completedSteps.includes(4)
                ? `complete-stepper`
                : ``
            } custom-stepper-button `}
            onClick={() => {
              setCurrentStep(4);
            }}
          >
            <div className="stepper-button-title">Add Products</div>
            <div className="stepper-button-subTitle">
              Click and drag the product into the environment
            </div>
          </button>
        </div>
        {currentStep === 1 && (
          <div className="custom-drag-file-container">
            <div className="custom-drag-logo-content">
              <LogoIcon />
              <div className="custom-drag-logo-title">Add Your Logo</div>
            </div>
            <div className={`custom-drag-box ${isDragActive ? 'active' : ''}`} {...dropzone1.getRootProps()}>
              <input {...dropzone1.getInputProps()} accept="image/*" />
              <div className="custom-drag-box-title">
                Drag and drop an image file here or
              </div>
              <div className="custom-drag-box-subTitle">
                Upload from computer
              </div>
              { logoName &&
                <div className="custom-drag-box-title">
                  {logoName}
                </div>
              } 
            </div>
          </div>
        )}
        {currentStep === 2 && (
          <div className="custom-drag-file-container">
            <div className="custom-drag-logo-content">
              <LogoIcon />
              <div className="custom-drag-logo-title">
                Add Campaign Image or Video
              </div>
            </div>
            <div className={`custom-drag-box ${isDragActive ? 'active' : ''}`} {...dropzone2.getRootProps()}>
              <input {...dropzone2.getInputProps()} accept="image/*,video/*" />
              <div className="custom-drag-box-title">
                Drag and drop an image file here or
              </div>
              <div className="custom-drag-box-subTitle">
                Upload from computer
              </div>
              { fileName &&
                <div className="custom-drag-box-title">
                  {fileName}
                </div>
              }             
            </div>
          </div>
        )}
        {currentStep === 3 && (
          <div className="custom-create-input-container">
            <div className="custom-create-input-group">
              <div className="custom-create-inputs">
                <LightingIcon />
                <div className="custom-create-input-title">Lighting</div>
              </div>
              <div className="custom-create-selectBox">
                <select
                  name="bright"
                  value={selectComponents.bright}
                  onChange={handleRoom}
                >
                  <option value='true'>Bright</option>
                  <option value='false'>Warm</option>
                </select>
              </div>
            </div>
            <div className="custom-create-input-group">
              <div className="custom-create-inputs">
                <ColorIcon />
                <div className="custom-create-input-title">
                  Counter Colour
                </div>
              </div>
              <div className="custom-create-selectBox">
                <select
                  name="color"
                  value={selectComponents.color}
                  onChange={handleRoom}
                >
                  <option value="#FFFFFF">White</option>
                  <option value="#F5D7D5">Rose Pink</option>
                  <option value="#A59385">Cappuccino</option>
                </select>
              </div>
            </div>
            <div className="custom-create-input-group">
              <div className="custom-create-inputs">
                <TextureIcon />
                <div className="custom-create-input-title">
                  Counter Texture
                </div>
              </div>
              <div className="custom-create-selectBox">
                <select
                  name="matTexture"
                  value={selectComponents.matTexture}
                  onChange={handleRoom}
                >
                  <option value="1">Glossy</option>
                  <option value="2">Matt</option>
                </select>
              </div>
            </div>
          </div>
        )}
        {currentStep === 4 && (
          <div className="custom-add-product-container">
            <div className="custom-add-product-group">
              <div className="product-card-container">
                <div className="product-card">
                  <img src={Product1} alt="Product 1"     
                  onMouseDown={() => handleImageClick('model1')}    
                  />
                </div>
                <div className="product-card-name">Product Name</div>
              </div>
              <div className="product-card-container">
                <div className="product-card">
                  <img src={Product2} alt="Product 2"  
                  onMouseDown={() => handleImageClick('model2')}          
                   />
                </div>
                <div className="product-card-name">Product Name</div>
              </div>
              <div className="product-card-container">
                <div className="product-card">
                  <img src={Product3} alt="Product 3" 
                  onMouseDown={() => handleImageClick('model3')}     
                  />
                </div>
                <div className="product-card-name">Product Name</div>
              </div>
              <div className="product-card-container">
                <div className="product-card">
                  <img src={Product4} alt="Product 4" 
                  onMouseDown={() => handleImageClick('model4')}         
                  />
                </div>
                <div className="product-card-name">Product Name</div>
              </div>
              <div className="product-card-container">
                <div className="product-card">
                  <img src={Product5} alt="Product 5" 
                  onMouseDown={() => handleImageClick('model5')}    
                  />
                </div>
                <div className="product-card-name">Product Name</div>
              </div>
            </div>
          </div>
        )}
        <div className="custom-create-cta-group">
          <button
            className={`common-cta-button`}
            onClick={() => {
              if (currentStep !== 4) {
                setCurrentStep(currentStep + 1);
              } else {
                setCurrentStep(1);
              }
            }}
          >
            <span className="common-cta-text">Skip</span>
          </button>
          <button className={`common-cta-button`} onClick={handleStep}>
            <span className="common-cta-text">Apply</span>
          </button>
        </div>
      </div>
    </div>
    {openDialog && (
      <CongratulationDialog
        handleCloseDialog={handleClose}
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
      />
    )}
    {openEmailDialog && (
      <EmailDialog
        handleCloseDialog={handleClose}
        openEmailDialog={openEmailDialog}
        setOpenEmailDialog={setOpenEmailDialog}
      />
    )}
  </div>
  )
}

export default ThreeScreen
