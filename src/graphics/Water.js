import depthCopy from './shaders/depthCopy.frag'
import waterVertex from './shaders/water.vert'
import waterCommon from './shaders/waterCommon.glsl'
import waterNormal from './shaders/waterNormal.glsl'
import waterSurface from './shaders/water.frag'
import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

// Preserve opaque depth and radiance for measuring the submerged view ray.
export function createWater(scene,map,camera,target,noise,settings){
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
    absorption:settings.absorption,ripples:settings.ripples
  }
  scene.traverse(o=>{if(o.isLight)o.layers.enable(1)})
  const water=['River_Water','Waterfalls'].map((name,index)=>{
    const mesh=map.getObjectByName(name)
    mesh.layers.set(1)
    const material=new T.MeshPhysicalMaterial({
      color:0x287485,metalness:0,ior:1.333,side:T.DoubleSide,roughness:.16
    })
    mesh.material=material
    material.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,shared,{cascade:{value:index}})
      shader.vertexShader='varying vec3 waterPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',waterVertex)
      shader.fragmentShader=waterCommon+'\n'+shader.fragmentShader.replace('#include <normal_fragment_maps>',waterNormal).replace('#include <opaque_fragment>',waterSurface)
    }
    return material
  })
  return (renderer,dt)=>{
    shared.flow.value+=dt*.027
    for(const material of water)material.roughness=settings.waterRoughness.value*.01
    opaque.setSize(target.width,target.height)
    renderer.setRenderTarget(opaque)
    renderer.render(scene,camera)
    renderer.setRenderTarget(target)
    copy.render(renderer)
    const mask=camera.layers.mask
    const clear=renderer.autoClear
    renderer.autoClear=false
    camera.layers.set(1)
    renderer.render(scene,camera)
    camera.layers.mask=mask
    renderer.autoClear=clear
  }
}
