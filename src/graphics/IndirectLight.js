import * as T from 'three'
import { dimensions,origin } from './BounceVolume.js'

export function createBounceTexture(uniforms){
  const texture=new T.Data3DTexture(new Uint8Array(dimensions.reduce((a,b)=>a*b,4)),...dimensions)
  texture.minFilter=texture.magFilter=T.LinearFilter
  texture.needsUpdate=true
  uniforms.bounceVolume={value:texture}
  uniforms.gridOrigin={value:new T.Vector3(...origin)}
  return texture
}

export function receiveBounce(scene,uniforms){
  const materials=new Set()
  scene.traverse(o=>{
    if(o.isMesh && o.material.isMeshLambertMaterial && !o.name.includes('Water'))materials.add(o.material)
  })
  for(const material of materials){
    const original=material.onBeforeCompile
    const cacheKey=material.customProgramCacheKey()
    material.customProgramCacheKey=()=>cacheKey+'-bounce'
    material.onBeforeCompile=(shader,renderer)=>{
      original.call(material,shader,renderer)
      for(const name of ['gi','gridOrigin','bounceVolume'])shader.uniforms[name]=uniforms[name]
      shader.fragmentShader=`uniform highp sampler3D bounceVolume;
        uniform vec3 gridOrigin;
        uniform float gi;
      `+shader.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
        if(gi>0.){
          vec3 probe=cameraPosition+(vec4(normal*.95-vViewPosition,0.)*viewMatrix).xyz;
          vec3 uvw=(probe-gridOrigin)/vec3(textureSize(bounceVolume,0));
          vec3 indirectFlux=texture(bounceVolume,uvw).rgb*2.;
          reflectedLight.indirectDiffuse+=diffuseColor.rgb*indirectFlux*indirectFlux*(gi*.02*RECIPROCAL_PI);
        }`)
    }
  }
}
