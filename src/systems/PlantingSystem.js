import * as T from 'three'
import { soils } from '../data/soils.js'
import { seeds } from '../data/plants.js'
import { interaction } from '../config/gameConfig.js'
import { controls } from '../config/controlsConfig.js'
import { createPlot,sow,water,grow } from '../entities/Plant.js'
import { createPlantingPrompt } from '../ui/components/PlantingPrompt.js'

const spacing=interaction.plotSize

export function createGarden(scene,camera,canvas,inventory,backpack,keys,blocked,village,restoration){
  const plots=new Map()
  const ray=new T.Raycaster()
  ray.layers.enable(1)
  const marker=new T.Mesh(new T.RingGeometry(.55,.60,40),new T.MeshBasicMaterial({color:0xfffa96,side:T.DoubleSide}))
  marker.rotation.x=-Math.PI/2
  scene.add(marker)
  const prompt=createPlantingPrompt(()=>setMode(!active),perform)
  let active=false, target=null
  function setMode(on){
    active=on
    keys.clear()
    if(on && document.pointerLockElement)document.exitPointerLock()
    prompt.setMode(on)
    target=null
    marker.visible=false
  }
  canvas.addEventListener('click',e=>{
    if(!active || backpack.open)return
    ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},camera)
    target=null
    marker.visible=false
    const point=village.pick(ray)
    if(!point)return
    const x=Math.round(point.x/spacing),z=Math.round(point.z/spacing)
    const y=village.floor(x*spacing,z*spacing)
    if(y===null || blocked(x*spacing,z*spacing))return
    target=x+','+z
    marker.position.set(x*spacing,y+.045,z*spacing)
    marker.visible=true
  })
  function available(){
    if(!active || !target || backpack.open)return
    const plot=plots.get(target), type=inventory.held
    if(!plot && soils[type])return [controls.soil,'Place soil']
    if(plot && !plot.seed && seeds[type])return [controls.plant,'Plant seed']
    if(plot?.seed && !plot.plant && type==='bucket')return [controls.water,'Shower']
  }
  function perform(){
    if(!available())return
    const type=inventory.held
    apply(target,type,marker.position.x,marker.position.z)
    inventory.consume()
    if(soils[type])restoration.updateClutter()
    if(seeds[type])restoration.plant()
    prompt.hideAction()
  }
  function apply(key,type,x,z){
    if(soils[type])plots.set(key,createPlot(scene,type,x,village.floor(x,z),z))
    else if(seeds[type])sow(plots.get(key),type)
    else if(type==='bucket')water(plots.get(key))
  }
  return {
    get plots(){return plots},
    snapshot(){
      return Array.from(plots,([key,{soil,seed,elapsed}])=>({key,soil,seed,elapsed}))
    },
    restore(saved,migrate=false){
      this.reset()
      for(const {key,soil,seed,elapsed} of saved){
        const [x,z]=key.split(',').map(Number)
        let destination=key
        if(migrate){
          // Search outward when a clearing plot falls on water or inside a village structure.
          search: for(let r=0;r<=32;r++){
            for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){
              if(Math.max(Math.abs(i),Math.abs(j))!==r)continue
              const a=x+i,b=z+j,slot=a+','+b
              if(plots.has(slot)||blocked(a*spacing,b*spacing)||village.floor(a*spacing,b*spacing)===null)continue
              destination=slot
              break search
            }
          }
        }
        const [gx,gz]=destination.split(',').map(Number)
        apply(destination,soil,gx*spacing,gz*spacing)
        if(seed)apply(destination,seed)
        if(elapsed!=null){
          apply(destination,'bucket')
          plots.get(destination).elapsed=elapsed
        }
      }
      this.tick(0)
    },
    explore(){setMode(false)},
    get active(){return active},
    handle(e){
      if(e.code===controls.mode){
        e.preventDefault()
        if(!e.repeat)setMode(!active)
        return true
      }
      if(!active)return false
      if(e.code==='Escape'){setMode(false);return true}
      if(e.code===controls.back && e.repeat)return true
      const option=available()
      if(option && e.code===option[0]){
        if(!e.repeat)perform()
        return true
      }
      return false
    },
    tick(dt){
      for(const plot of plots.values())grow(plot,dt)
      if(active)prompt.showSelection(camera,marker,target,plots.get(target),available(),inventory)
    },
    reset(){
      setMode(false)
      for(const {base} of plots.values()){
        scene.remove(base)
        base.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
      }
      plots.clear()
    }
  }
}
