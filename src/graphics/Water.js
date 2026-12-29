import { createReflection } from './PlanarReflection.js'
import depthCopy from './shaders/depthCopy.frag'
import waterVertex from './shaders/water.vert'
import waterCommon from './shaders/waterCommon.glsl'
import waterNormal from './shaders/waterNormal.glsl'
import waterSurface from './shaders/water.frag'
import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

// Preserve opaque depth and radiance for measuring the submerged view ray.
export function createWater(scene,map,camera,target,noise,settings,updateVisibility){
  const opaque=target.clone()
  const copy=new FullScreenQuad(new T.ShaderMaterial({
    uniforms:{source:{value:opaque.texture},sourceDepth:{value:opaque.depthTexture}},
    vertexShader:'varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:depthCopy,
    depthFunc:T.AlwaysDepth
  }))
  const shared={
    bed:{value:opaque.texture},bedDepth:{value:opaque.depthTexture},waves:{value:noise},
    clipPlanes:{value:new T.Vector2(camera.near,camera.far)},flow:{value:0},
    cloudShadow:settings.cloudShadow,absorption:settings.absorption,ripples:settings.ripples
  }
  for(const key of ['skyMap','sky','sunGround','moonGround','skyIrradiance','sunDir','moonDir','size']){
    shared[key]=settings[key]
  }
  const reflectRiver=createReflection(map.getObjectByName('River_Water'),camera,target,settings,shared)
  scene.traverse(o=>{if(o.isLight)o.layers.enable(1)})
  for(const [index,name] of ['River_Water','Waterfalls'].entries()){
    const mesh=map.getObjectByName(name)
    mesh.layers.set(1)
    const material=new T.MeshLambertMaterial({
      color:0x287485,side:T.DoubleSide
    })
    mesh.material=material
    material.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,shared,{cascade:{value:index}})
      shader.vertexShader='varying vec3 waterPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',waterVertex)
      shader.fragmentShader=waterCommon+'\n'+shader.fragmentShader.replace('#include <normal_fragment_maps>',waterNormal)
        .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
          reflectedLight.directDiffuse*=texture2D(cloudShadow,waterPos.xz*.01+.5).rgb;`)
        .replace('#include <opaque_fragment>',waterSurface)
    }
  }
  // Reuse a completed occlusion result only when the camera still matches.
  // Poll without blocking the GPU, and keep drawing the water itself.
  const tested=new T.Matrix4(),viewProjection=new T.Matrix4()
  let query=null,pending=false,visible=true
  return (renderer,dt)=>{
    const gl=renderer.getContext()
    if(pending && gl.getQueryParameter(query,gl.QUERY_RESULT_AVAILABLE)){
      visible=gl.getQueryParameter(query,gl.QUERY_RESULT)
      pending=false
    }
    viewProjection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    if(!viewProjection.equals(tested))visible=true
    shared.hasReflection.value=false
    const reflected=visible?reflectRiver.prepare():null
    updateVisibility(camera,reflected)
    shared.flow.value+=dt*.027
    opaque.setSize(target.width,target.height)
    renderer.setRenderTarget(opaque)
    renderer.render(scene,camera)
    if(reflected)reflectRiver.render(renderer,scene)
    renderer.setRenderTarget(target)
    copy.render(renderer)
    const mask=camera.layers.mask
    const clear=renderer.autoClear
    renderer.autoClear=false
    camera.layers.set(1)
    const measure=!pending && settings.reflections.value
    if(measure){
      query??=gl.createQuery()
      gl.beginQuery(gl.ANY_SAMPLES_PASSED,query)
      tested.copy(viewProjection)
    }
    try{
      renderer.render(scene,camera)
    }finally{
      if(measure){
        gl.endQuery(gl.ANY_SAMPLES_PASSED)
        pending=true
      }
      camera.layers.mask=mask
      renderer.autoClear=clear
    }
  }
}
