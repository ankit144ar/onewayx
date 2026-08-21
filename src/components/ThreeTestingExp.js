import React, { useState, useRef, useEffect } from 'react';
import * as THREE from "three";
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter';
import { saveAs } from 'file-saver';

function ThreeTestingExp() {
    const containerRef = useRef();
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(
        45,
        window.innerWidth / window.innerHeight,
        0.001,
        1000
    );
    camera.position.set(0.04, 0.27, 1.5);
    camera.fov = 2 * Math.atan(36 / (2 * 50)) * (180 / Math.PI);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    useEffect(() => {
        const container = containerRef.current;
        if (container) {
            container.appendChild(renderer.domElement);
        }

        const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
        const cubeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
        const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);

        const cubeMaterial2 = new THREE.MeshBasicMaterial({ color: 0xff0000 });
        const cube2 = new THREE.Mesh(cubeGeometry, cubeMaterial2);
        scene.add(cube);
        cube.position.set(0,0,-1);
        scene.add(cube2);
        cube2.position.set(0,0,1);

        const animate = () => {
            requestAnimationFrame(animate);
            renderer.render(scene, camera);
        };
        animate();

        return () => {
            container.removeChild(renderer.domElement);
        };
    }, []);
    
    function download() {
        const exporter = new GLTFExporter();
        exporter.parse(
          scene,
          function (gltfJson) {
            console.log(gltfJson);
            const jsonString = JSON.stringify(gltfJson);
            console.log(jsonString);
      
            // The following doesn't seem to work due to iframe sandboxing.
            // But please save the gltf json from the Console to obtain the file.
            const blob = new Blob([jsonString], { type: "application/json" });
            saveAs(blob, "colored-square.gltf");
            console.log("Download requested");
          },
          { binary: false }
        );
      }

    // function download() {
    //     const exporter = new GLTFExporter();
    //     exporter.parse(
    //         scene,
    //         function (glb) {
    //             const blob = new Blob([glb], { type: 'application/octet-stream' });
    //             save(blob, 'model.glb');
    //         },
    //         { binary: true }
    //     );
    // }
    
    // function save(blob, fileName) {
    //     const link = document.createElement('a');
    //     link.href = URL.createObjectURL(blob);
    //     link.download = fileName;
    //     link.click();
    // }

    return (
        <div>
            <div ref={containerRef} style={{ height: "100%", overflow: "hidden" }}></div>
            <button id='export' onClick={download}>Export Cube</button>
        </div>
    );
}

export default ThreeTestingExp;
