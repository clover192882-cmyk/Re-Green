import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import fragmentShader from './shaders/cloudShadow.frag'

// Bake a tileable field of rounded updrafts. The GPU samples this volume
// along both the view and light rays, including the terrain shadow rays.
function cumulusVolume(){
  const n=96, height=56, data=new Uint8Array(n*height*n)
  let seed=731
  function random(){seed=seed*16807%2147483647;return seed/2147483647}
  const grid=Float32Array.from({length:32**3},random)
  const value=(i,j,k)=>grid[(i&31)+32*(j&31)+1024*(k&31)]
  function noise(x,y,z){
    const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z)
    const a=x-i,b=y-j,c=z-k
    const u=a*a*(3-2*a),v=b*b*(3-2*b),w=c*c*(3-2*c)
    const low=((1-u)*value(i,j,k)+u*value(i+1,j,k))*(1-v)
      +((1-u)*value(i,j+1,k)+u*value(i+1,j+1,k))*v
    const high=((1-u)*value(i,j,k+1)+u*value(i+1,j,k+1))*(1-v)
      +((1-u)*value(i,j+1,k+1)+u*value(i+1,j+1,k+1))*v
    return low+(high-low)*w
  }
  const puffs=[[0,1.6,0,1.65],[.38,2.6,-.25,1.33],[-1,2,.18,1.19]]
  for(let i=0;i<44;i++){
    const a=random()*Math.PI*2,d=random()*2.6
    const y=.4+random()*(3.1-d)
    puffs.push([Math.cos(a)*d,y,Math.sin(a)*d,.48+random()*.75])
  }
  let index=0
  for(let k=0;k<n;k++)for(let j=0;j<height;j++)for(let i=0;i<n;i++){
    const x=((i+.5)/n-.5)*9,y=(j+.5)/height*5,z=((k+.5)/n-.5)*9
    let field=-2
    for(const p of puffs){
      const dx=x-p[0],dy=y-p[1],dz=z-p[2]
      field=Math.max(field,p[3]-Math.sqrt(dx*dx+dy*dy+dz*dz))
    }
    if(field>-.65){
      let detail=0
      for(let f=1;f<=16;f*=2)detail+=(noise((x+6)*f,y*f,(z+6)*f)-.5)/f
      const density=(field+detail*.82+.08)*2.8
      const edge=Math.min(y*4,(5-y)*3,(4.5-Math.max(Math.abs(x),Math.abs(z)))*3)
      data[index]=255*Math.max(0,Math.min(1,density,edge))
    }
    index++
  }
  const texture=new T.Data3DTexture(data,n,height,n)
  texture.format=T.RedFormat
  texture.generateMipmaps=true
  texture.minFilter=T.LinearMipmapLinearFilter
  texture.magFilter=T.LinearFilter
  texture.needsUpdate=true
  return texture
}

export function createClouds(uniforms){
  uniforms.cloudVolume={value:cumulusVolume()}
  uniforms.drift={value:new T.Vector2()}
  // Project the same moving volume onto the village at ground level.
  const shadow=new T.WebGLRenderTarget(16,16,{depthBuffer:false})
  const quad=new FullScreenQuad(new T.ShaderMaterial({uniforms,fragmentShader,
    vertexShader:'varying vec2 groundUV;void main(){groundUV=uv;gl_Position=vec4(position.xy,0.,1.);}',
    depthTest:false,depthWrite:false
  }))
  uniforms.cloudShadow={value:shadow.texture}
  return {tick(renderer,dt,wind){
    const d=dt*wind*.00055
    uniforms.drift.value.x+=d
    uniforms.drift.value.y+=d*.32
    renderer.setRenderTarget(shadow)
    quad.render(renderer)
  }}
}
