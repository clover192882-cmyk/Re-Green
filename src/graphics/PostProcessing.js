import { createWater } from './Water.js'
import { noiseMap,textureVillage } from './ProceduralTextures.js'
import { config,options,onGraphicsChange } from '../config/graphicsConfig.js'
import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import fragmentShader from './shaders/atmosphere.frag'

export function createGraphics(renderer,scene,camera,sun,map){
  // Three.js applies tone mapping only on the final pass to the screen.
  renderer.toneMapping=T.ACESFilmicToneMapping
  const noise=noiseMap()
  const moon=new T.DirectionalLight(0xa4caff)
  moon.position.set(12,6,-8)
  scene.add(moon)
  const uniforms=Object.fromEntries(options.map(([key])=>[key,{value:config[key]}]))
  textureVillage(map,uniforms,noise)
  const size=new T.Vector2()
  const target=new T.WebGLRenderTarget(1,1,{
    type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,
    depthTexture:new T.DepthTexture(1,1)
  })
  Object.assign(uniforms,{
    frame:{value:target.texture},depthMap:{value:target.depthTexture},grain:{value:noise},
    inverseProjection:{value:camera.projectionMatrixInverse},world:{value:camera.matrixWorld},
    sunDir:{value:sun.position.clone().normalize()},moonDir:{value:moon.position.clone().normalize()},
    size:{value:size},time:{value:0}
  })
  const renderWater=createWater(scene,map,camera,target,noise,uniforms)
  const quad=new FullScreenQuad(new T.ShaderMaterial({uniforms,fragmentShader,
    vertexShader:'varying vec2 screenUV;void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}',
    depthTest:false,depthWrite:false
  }))
  function resize(){
    renderer.setPixelRatio(Math.min(devicePixelRatio,2)*config.resolution/100)
    renderer.setSize(innerWidth,innerHeight)
    renderer.getDrawingBufferSize(size)
    target.setSize(size.x,size.y)
    camera.aspect=innerWidth/innerHeight
    camera.updateProjectionMatrix()
  }
  function refresh(){
    for(const [key] of options)uniforms[key].value=config[key]
    renderer.toneMappingExposure=config.exposure/100
    sun.intensity=config.sun*.021
    moon.intensity=config.moon*.014
    sun.castShadow=config.shadows
    if(renderer.getPixelRatio()!==Math.min(devicePixelRatio,2)*config.resolution/100)resize()
  }
  onGraphicsChange(refresh)
  refresh()
  resize()
  window.addEventListener('resize',resize)
  return dt=>{
    uniforms.time.value+=dt*config.wind*.0001
    renderWater(renderer,dt)
    renderer.setRenderTarget(null)
    quad.render(renderer)
  }
}
