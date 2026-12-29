import { createRelief } from './SurfaceRelief.js'
import reliefFragment from './shaders/relief.frag'
import terrainColor from './shaders/terrain.frag'
import * as T from 'three'

// Repeatable value noise with mipmaps for stone, timber, soil and water.
export function noiseMap(){
  const n=256,bytes=new Uint8Array(n*n*4)
  let seed=2831
  for(let period=4;period<=256;period*=2){
    const values=Float32Array.from({length:period*period},()=> (seed=seed*16807%2147483647)/2147483647)
    const at=(x,y)=>values[(y%period)*period+(x%period)]
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const u=x*period/n,v=y*period/n,i=Math.floor(u),j=Math.floor(v)
      const a=T.MathUtils.smoothstep(u-i,0,1),b=T.MathUtils.smoothstep(v-j,0,1)
      const f=T.MathUtils.lerp(T.MathUtils.lerp(at(i,j),at(i+1,j),a),T.MathUtils.lerp(at(i,j+1),at(i+1,j+1),a),b)
      const k=(y*n+x)*4
      bytes[k]+=Math.floor(f*96*Math.pow(4/period,.65))
      if(period>=32)bytes[k+1]+=Math.floor(f*63)
      bytes[k+3]=255
    }
  }
  const tex=new T.DataTexture(bytes,n,n)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.generateMipmaps=true
  tex.minFilter=T.LinearMipmapLinearFilter
  tex.magFilter=T.LinearFilter
  tex.needsUpdate=true
  return tex
}

export function textureVillage(map,uniforms,noise){
  const kinds={
    Island_Terrain:'ground',Village_Paths:'stone',Bridge:'timber',
    Village_Props:'timber',Village_Buildings:'plaster'
  }
  const tiles=new Map()
  map.traverse(o=>{
    if(!o.isMesh || o.name.includes('Water'))return
    // The GLB shares one material between buildings, foliage, props and the bridge.
    const kind=kinds[o.name]
    if(kind && !tiles.has(kind))tiles.set(kind,createRelief(kind,noise))
    const tile=tiles.get(kind)
    o.material=o.material.clone()
    o.material.customProgramCacheKey=()=>tile?'village-relief':'village-color'
    o.material.onBeforeCompile=shader=>{
      if(tile){
        shader.uniforms.normalStrength=uniforms.normalStrength
        shader.uniforms.parallax=uniforms.parallax
        shader.uniforms.reliefMap={value:tile.texture}
        shader.uniforms.reliefScale={value:new T.Vector2(1/tile.width,tile.height/tile.width)}
        shader.fragmentShader='uniform sampler2D reliefMap; uniform vec2 reliefScale; uniform float normalStrength,parallax;\n'
          +shader.fragmentShader.replace('#include <normal_fragment_maps>',reliefFragment)
      }
      shader.uniforms.greenery=uniforms.greenery
      shader.uniforms.detail=uniforms.detail
      shader.uniforms.grain={value:noise}
      shader.uniforms.cloudShadow=uniforms.cloudShadow
      shader.vertexShader='varying vec3 surfacePos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsurfacePos=(modelMatrix*vec4(position,1.)).xyz;')
      shader.fragmentShader='varying vec3 surfacePos; uniform float detail,greenery; uniform sampler2D grain, cloudShadow;\n'
        +shader.fragmentShader.replace('#include <color_fragment>',terrainColor)
          .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
            reflectedLight.directDiffuse*=texture2D(cloudShadow,surfacePos.xz*.01+.5).rgb;`)
    }
  })
}
