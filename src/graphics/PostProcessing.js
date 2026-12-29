import { receiveBounce } from './IndirectLight.js'
import { createLens } from './Lens.js'
import { createDaylight } from '../world/Lighting.js'
import { createClouds } from './Clouds.js'
import { createWater } from './Water.js'
import { noiseMap,textureVillage } from './ProceduralTextures.js'
import { config,options,onGraphicsChange } from '../config/graphicsConfig.js'
import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import fragmentShader from './shaders/atmosphere.frag'

export async function createGraphics(renderer,scene,camera,lighting,map,updateVisibility,greenery){
  // Three.js applies tone mapping only on the final pass to the screen.
  renderer.toneMapping=T.ACESFilmicToneMapping
  const noise=noiseMap()
  const uniforms=Object.fromEntries(options.map(([key])=>[key,{value:config[key]}]))
  const daylight=createDaylight(lighting,uniforms,config,map)
  const cloudLayer=createClouds(uniforms)
  uniforms.greenery=greenery
  textureVillage(map,uniforms,noise)
  receiveBounce(scene,uniforms)
  const size=new T.Vector2()
  const target=new T.WebGLRenderTarget(1,1,{
    type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,
    depthTexture:new T.DepthTexture(1,1)
  })
  Object.assign(uniforms,{
    frame:{value:target.texture},depthMap:{value:target.depthTexture},
    inverseProjection:{value:camera.projectionMatrixInverse},world:{value:camera.matrixWorld},
    size:{value:size}
  })
  const lens=createLens(camera,uniforms,target.texture.type)
  const renderWater=createWater(scene,map,camera,target,noise,uniforms,updateVisibility)
  const quad=new FullScreenQuad(new T.ShaderMaterial({uniforms,fragmentShader,
    vertexShader:'varying vec2 screenUV;void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}',
    depthTest:false,depthWrite:false
  }))
  function resize(){
    renderer.setPixelRatio(Math.min(devicePixelRatio,2)*config.resolution/100)
    renderer.setSize(innerWidth,innerHeight,false)
    renderer.getDrawingBufferSize(size)
    target.setSize(size.x,size.y)
    lens.resize()
    camera.aspect=innerWidth/innerHeight
    camera.updateProjectionMatrix()
  }
  function refresh(){
    for(const [key] of options)uniforms[key].value=config[key]
    daylight.refresh()
    if(renderer.getPixelRatio()!==Math.min(devicePixelRatio,2)*config.resolution/100)resize()
  }
  onGraphicsChange(refresh)
  refresh()
  resize()
  window.addEventListener('resize',resize)
  await daylight.ready
  return dt=>{
    daylight.tick(dt)
    cloudLayer.tick(renderer,dt,config.wind)
    renderWater(renderer,dt)
    renderer.setRenderTarget(lens.scene)
    quad.render(renderer)
    lens.finish(renderer,dt,daylight)
  }
}
