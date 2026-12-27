import { createWater } from './water.js'
import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import fragmentShader from './atmosphere.frag'

const options=[
  ['resolution','Resolution scale',100,50,100,5],
  ['shadows','Dynamic shadows',true],
  ['detail','Procedural texture strength',45,0,100,5],
  ['sun','Sunlight',100,0,160,5],
  ['moon','Secondary light',15,0,100,5],
  ['sky','Atmospheric scattering',true],
  ['haze','Aerosol density',100,0,200,5],
  ['multiple','Multiple scattering',true],
  ['fog','Height fog density',40,0,100,5],
  ['falloff','Fog height falloff',25,0,100,5],
  ['ao','Ambient occlusion',55,0,100,5],
  ['gi','Screen-space global illumination',50,0,100,5],
  ['samples','Lighting samples',12,4,24,4],
  ['clouds','Cloud coverage',59,0,100,5],
  ['wind','Cloud speed',20,0,100,5],
  ['absorption','Water absorption',80,0,200,5],
  ['waterRoughness','Water roughness',16,4,100,2],
  ['ripples','Water ripples',35,0,100,5],
  ['exposure','ACES Filmic exposure',100,50,150,5],
  ['grading','Color grading',true],
  ['warmth','Temperature',6,-50,50,1],
  ['tint','Tint',0,-50,50,1],
  ['gradeContrast','Contrast',106,50,150,1],
  ['gradeSaturation','Saturation',108,0,160,1]
]
const defaults=Object.fromEntries(options.map(([key,,value])=>[key,value]))
const config={...defaults}
try{Object.assign(config,JSON.parse(localStorage.getItem('regreen.graphics')))}catch{}
const uniforms=Object.fromEntries(options.map(([key])=>[key,{value:config[key]}]))
let refresh=()=>{}

export function graphicsPanel(settings){
  const list=document.createElement('form')
  const syncInputs=[]
  list.id='graphics'
  settings.append(list)
  for(const [key,title,value,min,max,step] of options){
    const label=document.createElement('label')
    const input=document.createElement('input')
    const reading=document.createElement('span')
    input.name=key
    input.type=typeof value==='boolean'?'checkbox':'range'
    if(input.type==='range')Object.assign(input,{min,max,step})
    function sync(){
      input.checked=!!config[key]
      input.value=config[key]
      reading.textContent=input.type==='range'?config[key]+(key==='samples'?'':'%'):''
      uniforms[key].value=config[key]
    }
    input.oninput=()=>{
      config[key]=input.type==='range'?+input.value:input.checked
      sync()
      refresh()
      try{localStorage.setItem('regreen.graphics',JSON.stringify(config))}catch{}
    }
    syncInputs.push(sync)
    sync()
    label.append(title,input,reading)
    list.append(label)
  }
  const reset=document.createElement('button')
  reset.type='button'
  reset.textContent='Restore defaults'
  reset.onclick=()=>{
    Object.assign(config,defaults)
    syncInputs.forEach(sync=>sync())
    refresh()
    try{localStorage.removeItem('regreen.graphics')}catch{}
  }
  list.append(reset)
  return list
}

// Repeatable value noise with mipmaps for stone, timber, soil and cloud layers.
function noiseMap(){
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

export function createGraphics(renderer,scene,camera,sun,map){
  // Three.js applies tone mapping only on the final pass to the screen.
  renderer.toneMapping=T.ACESFilmicToneMapping
  const noise=noiseMap()
  const moon=new T.DirectionalLight(0xa4caff)
  moon.position.set(12,6,-8)
  scene.add(moon)
  const seen=new Set()
  map.traverse(o=>{
    if(!o.isMesh || seen.has(o.material) || o.name.includes('Water'))return
    seen.add(o.material)
    o.material.onBeforeCompile=shader=>{
      shader.uniforms.detail=uniforms.detail
      shader.uniforms.grain={value:noise}
      shader.vertexShader='varying vec3 surfacePos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsurfacePos=(modelMatrix*vec4(position,1.)).xyz;')
      shader.fragmentShader='varying vec3 surfacePos; uniform float detail; uniform sampler2D grain;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        vec3 weights=abs(normalize(cross(dFdx(surfacePos),dFdy(surfacePos))));
        weights/=max(dot(weights,vec3(1.)),0.001);
        vec3 p=surfacePos*.34;
        vec2 grainValue=texture2D(grain,p.zy).rg*weights.x+texture2D(grain,p.xz).rg*weights.y+texture2D(grain,p.xy).rg*weights.z;
        diffuseColor.rgb*=1.+detail*.01*dot(grainValue-vec2(.47,.49),vec2(.85,1.15));
      `)
    }
  })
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
  refresh=()=>{
    renderer.toneMappingExposure=config.exposure/100
    sun.intensity=config.sun*.021
    moon.intensity=config.moon*.014
    sun.castShadow=config.shadows
    if(renderer.getPixelRatio()!==Math.min(devicePixelRatio,2)*config.resolution/100)resize()
  }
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
