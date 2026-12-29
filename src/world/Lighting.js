import { surfaceGrid } from '../graphics/BounceVolume.js'
import { createBounceTexture } from '../graphics/IndirectLight.js'
import * as T from 'three'
import { skyWidth,skyHeight } from './Atmosphere.js'

export function addLighting(scene){
  const ambient=new T.HemisphereLight(0xffffff,0xffffff,1)
  const sun=new T.DirectionalLight()
  const moon=new T.DirectionalLight()
  scene.add(ambient,sun,moon)
  for(const light of [sun,moon]){
    light.shadow.mapSize.set(2048,2048)
    Object.assign(light.shadow.camera,{left:-44,right:44,top:44,bottom:-44,near:.2,far:150})
    light.shadow.normalBias=.035
    light.shadow.bias=-.00015
    light.shadow.camera.updateProjectionMatrix()
  }
  return {ambient,sun,moon}
}

export function createDaylight(lighting,uniforms,config,map){
  const {ambient,sun,moon}=lighting
  const data=new Uint16Array(skyWidth*skyHeight*4)
  const skyMap=new T.DataTexture(data,skyWidth,skyHeight,T.RGBAFormat,T.HalfFloatType)
  skyMap.wrapS=T.RepeatWrapping
  skyMap.minFilter=skyMap.magFilter=T.LinearFilter
  uniforms.skyMap={value:skyMap}
  uniforms.skyIrradiance={value:ambient.color}
  for(const key of ['sunDir','moonDir','sunGround','moonGround','sunCloud','moonCloud']){
    uniforms[key]={value:new T.Vector3()}
  }
  const worker=new Worker(new URL('./sky.worker.js',import.meta.url),{type:'module'})
  const volume=createBounceTexture(uniforms)
  worker.postMessage({cells:surfaceGrid(map)})
  let busy=false,pending=null,previousKey='',hour=config.hour,selectedHour=hour
  let initialized,fail
  const ready=new Promise((resolve,reject)=>{initialized=resolve;fail=reject})
  worker.onerror=e=>fail(new Error(e.message))
  let adaptation=1
  function apply({lights,diffuse,pixels,bounce}){
    if(bounce){
      volume.image.data=bounce
      volume.needsUpdate=true
    }
    for(let i=0;i<data.length;i++)data[i]=T.DataUtils.toHalfFloat(pixels[i])
    skyMap.needsUpdate=true
    ambient.color.fromArray(diffuse)
    ambient.groundColor.copy(ambient.color)
    for(const [index,light] of [sun,moon].entries()){
      const {dir,ground,cloud}=lights[index]
      const name=index===0?'sun':'moon'
      uniforms[name+'Dir'].value.copy(dir)
      uniforms[name+'Cloud'].value.fromArray(cloud)
      uniforms[name+'Ground'].value.fromArray(ground)
      light.position.copy(dir).multiplyScalar(72)
      light.color.fromArray(ground)
      ambient.groundColor.add(light.color.clone().multiplyScalar(Math.max(0,dir.y)))
    }
    // Adapt exposure to horizontal irradiance, leaving the manual EV scale intact.
    const level=ambient.groundColor.g
    adaptation=Math.min(80,Math.pow(Math.max(.001,Math.min(1,level)),-.8))
      *Math.pow(Math.max(1,level/1.9),-.4)
    // Approximate diffuse reflection from the land below the sky dome.
    ambient.groundColor.multiplyScalar(.18)
    updateShadows()
  }
  function updateShadows(){
    const sunlight=sun.color.g>moon.color.g
    sun.castShadow=config.shadows && sunlight
    moon.castShadow=config.shadows && !sunlight
  }
  function send(){
    if(!pending||busy)return
    busy=true
    worker.postMessage(pending)
    pending=null
  }
  worker.onmessage=({data})=>{
    busy=false
    apply(data)
    initialized()
    send()
  }
  function update(){
    const {sun,moon,haze,sky,multiple}=config
    const indirect=config.gi>0
    const key=[hour,sun,moon,haze,sky,multiple,indirect].join('/')
    if(previousKey===key)return
    previousKey=key
    pending={hour,config:{sun,moon,haze,sky,multiple,indirect}}
    send()
  }
  function refresh(){
    if(!config.cycle || selectedHour!==config.hour)hour=config.hour
    selectedHour=config.hour
    updateShadows()
    update()
  }
  refresh()
  let elapsed=0
  return {ready,refresh,get exposure(){return adaptation},tick(dt){
    if(!config.cycle)return
    // One game minute per real second.
    elapsed+=dt
    if(elapsed>=1){
      hour=(hour+elapsed/60)%24
      elapsed=0
      update()
    }
  }}
}
