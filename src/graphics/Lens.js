import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import meterShader from './shaders/meter.frag'
import bloomShader from './shaders/bloom.frag'
import lensShader from './shaders/lens.frag'

function pass(fragmentShader,uniforms){
  return new FullScreenQuad(new T.ShaderMaterial({
    uniforms,fragmentShader,depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 screenUV;void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}'
  }))
}

// Meter and filter the scene entirely on the GPU, before ACES and the HUD.
export function createLens(camera,settings,type){
  const buffer=()=>new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
  const scene=buffer(),levels=Array.from({length:5},buffer)
  let previous=buffer(),current=buffer(),initialized=false
  const sunUV={value:new T.Vector2()},dir=new T.Vector3()
  const sceneColor={value:scene.texture},meter={value:null}
  const {size,exposure,autoExposure,bloom,lensFlare,sunGround}=settings
  const meterPass=pass(meterShader,{
    sceneColor,autoExposure,exposure,size,sunUV,
    lastReading:{value:null},baseline:{value:1},delta:{value:0},firstFrame:{value:true},
    sunRadius:{value:0}
  })
  const filter=pass(bloomShader,{meter,source:{value:null},extract:{value:true}})
  const composite=pass(lensShader,{
    sceneColor,meter,bloom,lensFlare,sunUV,sunGround,size,
    fine:{value:levels[1].texture},mediumGlow:{value:levels[2].texture},
    wide:{value:levels[3].texture},halo:{value:levels[4].texture},
    ...Object.fromEntries(['grading','warmth','tint','gradeContrast','gradeSaturation'].map(k=>[k,settings[k]]))
  })
  function resize(){
    const {x,y}=size.value
    scene.setSize(x,y)
    levels.forEach((target,i)=>{
      const divisor=2**(i+1)
      target.setSize(Math.ceil(x/divisor),Math.ceil(y/divisor))
    })
  }
  function finish(renderer,dt,daylight){
    const inputs=meterPass.material.uniforms
    inputs.firstFrame.value=!initialized
    inputs.delta.value=Math.min(dt,.5)
    inputs.baseline.value=daylight.exposure
    inputs.lastReading.value=previous.texture
    inputs.sunRadius.value=.00465*camera.projectionMatrix.elements[5]*.5
    dir.copy(settings.sunDir.value).transformDirection(camera.matrixWorldInverse)
    sunUV.value.set(-1,-1)
    if(settings.sky.value && settings.sunDir.value.y>0 && dir.z<0 && lensFlare.value>0){
      dir.applyMatrix4(camera.projectionMatrix)
      sunUV.value.set(dir.x*.5+.5,dir.y*.5+.5)
    }
    renderer.setRenderTarget(current)
    meterPass.render(renderer)
    meter.value=current.texture
    initialized=true
    const swap=previous
    previous=current
    current=swap

    if(bloom.value>0){
      let source=scene
      for(const target of levels){
        filter.material.uniforms.source.value=source.texture
        filter.material.uniforms.extract.value=source===scene
        renderer.setRenderTarget(target)
        filter.render(renderer)
        source=target
      }
    }
    renderer.setRenderTarget(null)
    composite.render(renderer)
  }
  return {scene,finish,resize}
}
