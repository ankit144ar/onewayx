import { useThree, useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { useControls } from 'leva'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'
import { SSRPass } from 'three/examples/jsm/postprocessing/SSRPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { SAOPass } from 'three/examples/jsm/postprocessing/SAOPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js'
import * as THREE from 'three'
import { GTAOPass, SSAOPass } from 'three/examples/jsm/Addons.js'

export default function PostprocessingEffects({ floor }) {
  const { gl, scene, camera, size } = useThree()
  const composer = useRef()

   const toneMappingConfig = useControls('Tone Mapping', {
    mode: {
      value: THREE.ACESFilmicToneMapping,
      options: {
        None: THREE.NoToneMapping,
        Linear: THREE.LinearToneMapping,
        Reinhard: THREE.ReinhardToneMapping,
        Cineon: THREE.CineonToneMapping,
        ACESFilmic: THREE.ACESFilmicToneMapping,
      }
    },
    outputColorSpace: {
      value: THREE.SRGBColorSpace,
      options: {
        None: THREE.NoColorSpace,
        SRGB: THREE.SRGBColorSpace,
        LinearSRGB: THREE.LinearSRGBColorSpace,
        LinearDisplayP3: THREE.LinearDisplayP3ColorSpace,
      },
    },
    exposure: { value: 1.25, min: 0, max: 10 },
   },{ collapsed: true })
    
  // Leva controls
  const ssrConfig = useControls('SSR Properties', {
    enabled: true,
    bouncing: true,
    infiniteThick: false,
    renderToScreen: false,
    opacity: { value: 0.31, min: 0, max: 1, step: 0.01 },
    height: { value: size.height, min: 0, max: 2000, step: 1 },
    width: { value: size.width, min: 0, max: 2000, step: 1 },
    maxDistance: { value: 7, min: 0, max: 100, step: 0.1 },
    thickness: { value: 0.1, min: 0, max: 10, step: 0.0001 },
    distanceAttenuation: true,
    blur: true,
    fresnel: true,
    output: {
      value: 0,
      options: {
        Default: 0,
        'SSR Only': 1,
        Beauty: 3,
        Depth: 4,
        Normal: 5,
        Metalness: 6,
      },
    },
  },{ collapsed: true })

  const saoConfig = useControls('SAO', {
    enabled: false,
    saoBias: { value: 0.5, min: 0, max: 2 },
    saoIntensity: { value: 0.02, min: 0, max: 1 },
    saoScale: { value: 50, min: 0, max: 200 },
    saoKernelRadius: { value: 50, min: 1, max: 100 },
    saoBlurRadius: { value: 8, min: 0, max: 20 },
    saoBlurStdDev: { value: 4, min: 0, max: 10 },
  },{ collapsed: true })

  const bloomConfig = useControls('Unreal Bloom', {
    enabled: true,
    strength: { value: 0.2, min: 0, max: 3 },
    radius: { value: 0.5, min: 0, max: 3 },
    threshold: { value: 0.98, min: 0, max: 1 },
  },{ collapsed: true })

  const gtaoParams = useControls('GTAO Properties', {
    enabled: true,
    intensity: { value: 1.0, min: 0, max: 5, step: 0.1 },
    radius: { value: 0.5, min: 0, max: 5, step: 0.1 },
    bias: { value: 0.1, min: 0, max: 1, step: 0.01 },
    fade: { value: 0.01, min: 0, max: 0.5, step: 0.01 },
    blendIntensity: { value: 1, min: 0, max: 10, step: 0.01 },
    blendDistance: { value: 0.01, min: 0, max: 1, step: 0.01 },
  },{ collapsed: true })

  const ssaoParams = useControls('SSAO Properties', {
    enabled: false,
    output: {
      value: 0, // SSAOPass.OUTPUT.Default
      options: {
        Default: 0,
        'SSAO Only': 1,
        'SSAO Only + Blur': 2,
        Depth: 3,
        Normal: 4,
      },
    },
    kernelRadius: { value: 1.5, min: 0, max: 32 },
    minDistance: { value: 0.0013, min: 0.001, max: 0.02 },
    maxDistance: { value: 0.3, min: 0.01, max: 0.3 },
  },{ collapsed: true })

  const fxaaConfig = useControls('FXAA Properties', {
    enabled: false,
    resolutionScale: { value: 1, min: 0.1, max: 2, step: 0.01 }, // 1 = native resolution
  },{ collapsed: true })

  useEffect(() => {
    const renderPass = new RenderPass(scene, camera)

    const ssrPass = new SSRPass({
        gl,
        scene,
        camera,
        width: ssrConfig.width,
        height: ssrConfig.height,
        bouncing: ssrConfig.bouncing,
        groundReflector: null,
        selects: floor ? [floor] : null, // ← pass selected objects from props or context
      })
      
      ssrPass.infiniteThick = ssrConfig.infiniteThick
      ssrPass.renderToScreen = ssrConfig.renderToScreen
      ssrPass.opacity = ssrConfig.opacity
      ssrPass.thickness = ssrConfig.thickness
      ssrPass.maxDistance = ssrConfig.maxDistance
      ssrPass.distanceAttenuation = ssrConfig.distanceAttenuation
      ssrPass.blur = ssrConfig.blur
      ssrPass.fresnel = ssrConfig.fresnel
      ssrPass.output = ssrConfig.output
      ssrPass.tempColor = new THREE.Color(0xffffff)
      ssrPass.enabled = ssrConfig.enabled

    const saoPass = new SAOPass(scene, camera, false, true)
    saoPass.params.saoBias = saoConfig.saoBias
    saoPass.params.saoIntensity = saoConfig.saoIntensity
    saoPass.params.saoScale = saoConfig.saoScale
    saoPass.params.saoKernelRadius = saoConfig.saoKernelRadius
    saoPass.params.saoBlurRadius = saoConfig.saoBlurRadius
    saoPass.params.saoBlurStdDev = saoConfig.saoBlurStdDev

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(size.width, size.height),
      bloomConfig.strength,
      bloomConfig.radius,
      bloomConfig.threshold
    )

    const gtaoPass = new GTAOPass(scene, camera, size.width, size.height)

    gtaoPass.enabled = gtaoParams.enabled
    gtaoPass.intensity = gtaoParams.intensity
    gtaoPass.radius = gtaoParams.radius
    gtaoPass.bias = gtaoParams.bias
    gtaoPass.fade = gtaoParams.fade
    gtaoPass.blendIntensity = gtaoParams.blendIntensity
    gtaoPass.blendDistance = gtaoParams.blendDistance


    const ssaoPass = new SSAOPass(scene, camera, size.width, size.height)
    ssaoPass.output = ssaoParams.output
    ssaoPass.kernelRadius = ssaoParams.kernelRadius
    ssaoPass.minDistance = ssaoParams.minDistance
    ssaoPass.maxDistance = ssaoParams.maxDistance
    ssaoPass.enabled = ssaoParams.enabled

    const outputPass = new OutputPass()
    const fxaaPass = new ShaderPass(FXAAShader)
    fxaaPass.uniforms['resolution'].value.set(
        fxaaConfig.resolutionScale / size.width,
        fxaaConfig.resolutionScale / size.height
    )

    gl.outputColorSpace = toneMappingConfig.outputColorSpace
    gl.toneMapping = toneMappingConfig.mode
    gl.toneMappingExposure = toneMappingConfig.exposure

    const effectComposer = new EffectComposer(gl)
    effectComposer.setSize(size.width, size.height)
    effectComposer.setPixelRatio(gl.getPixelRatio())

    effectComposer.addPass(renderPass)
    if (ssrConfig.enabled) effectComposer.addPass(ssrPass)
    if (saoConfig.enabled) effectComposer.addPass(saoPass)
    if (bloomConfig.enabled) effectComposer.addPass(bloomPass)
    if (gtaoParams.enabled) effectComposer.addPass(gtaoPass)
    if (ssaoParams.enabled) effectComposer.addPass(ssaoPass)
    if (fxaaConfig.enabled) effectComposer.addPass(fxaaPass)
    effectComposer.addPass(outputPass)

    composer.current = effectComposer

    return () => {
      effectComposer.dispose()
    }
  }, [gl, scene, camera, size, floor, ssrConfig,toneMappingConfig, saoConfig, bloomConfig, gtaoParams, ssaoParams])

  useFrame(() => {
    composer.current?.render()
  }, 1)

  return null
}
