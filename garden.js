import * as T from 'three'
import { soils,seeds } from './supplies.js'

function part(parent,geometry,color,x,y,z){
  const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({color,flatShading:true}))
  mesh.position.set(x,y,z)
  mesh.castShadow=true
  parent.add(mesh)
  return mesh
}
function flower(plot){
  const group=new T.Group()
  plot.base.add(group)
  group.position.y=.09
  const height=seeds[plot.seed].seconds/32
  part(group,new T.CylinderGeometry(.024,.04,height,6),0x448340,0,height/2,0)
  for(const side of [-1,1]){
    const leaf=part(group,new T.OctahedronGeometry(.23),0x65b33c,side*.15,height*.43,0)
    leaf.scale.set(1,.35,.46)
    leaf.rotation.z=side*.5
  }
  const head=new T.Group()
  head.position.y=height
  group.add(head)
  head.rotation.x=plot.seed==='sunflower'?1:.42
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4
    const petal=part(head,new T.IcosahedronGeometry(.14),seeds[plot.seed].color,Math.cos(a)*.18,0,Math.sin(a)*.18)
    petal.scale.set(1,.4,.65)
    petal.rotation.y=-a
  }
  part(head,new T.DodecahedronGeometry(.115),plot.seed==='daisy'?0xffbd20:0x693722,0,.04,0)
  plot.head=head
  plot.plant=group
  head.visible=false
  group.scale.setScalar(.12)
}

export function createGarden(scene,camera,canvas,inventory,keys,blocked,village){
  const plots=new Map()
  const ray=new T.Raycaster()
  ray.layers.enable(1)
  const marker=new T.Mesh(new T.RingGeometry(.55,.60,40),new T.MeshBasicMaterial({color:0xfffa96,side:T.DoubleSide}))
  marker.rotation.x=-Math.PI/2
  scene.add(marker)
  const mode=document.createElement('button'), action=document.createElement('button'), guide=document.createElement('div')
  mode.id='mode'
  action.id='plotAction'
  guide.id='guide'
  document.body.append(mode,action,guide)
  let active=false, target=null
  function setMode(on){
    active=on
    keys.clear()
    if(on && document.pointerLockElement)document.exitPointerLock()
    document.body.classList.toggle('planting',on)
    mode.innerHTML='<kbd>Tab</kbd>'+(on?'Explore':'Planting')
    target=null
    marker.visible=false
    action.hidden=true
    guide.hidden=!on
  }
  mode.onclick=()=>setMode(!active)
  canvas.addEventListener('click',e=>{
    if(!active || inventory.open)return
    ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},camera)
    target=null
    marker.visible=false
    const point=village.pick(ray)
    if(!point)return
    const x=Math.round(point.x/1.2),z=Math.round(point.z/1.2)
    const y=village.floor(x*1.2,z*1.2)
    if(y===null || blocked(x*1.2,z*1.2))return
    target=x+','+z
    marker.position.set(x*1.2,y+.045,z*1.2)
    marker.visible=true
  })
  function available(){
    if(!active || !target || inventory.open)return
    const plot=plots.get(target), type=inventory.held
    if(!plot && soils[type])return ['P','Place soil']
    if(plot && !plot.seed && seeds[type])return ['S','Plant seed']
    if(plot?.seed && !plot.plant && type==='bucket')return ['S','Shower']
  }
  function perform(){
    if(!available())return
    apply(target,inventory.held,marker.position.x,marker.position.z)
    inventory.consume()
    action.hidden=true
  }
  function apply(key,type,x,z){
    const plot=plots.get(key)
    if(soils[type]){
      const base=part(scene,new T.CylinderGeometry(.49,.54,.12,12),soils[type].color,x,village.floor(x,z)+.06,z)
      plots.set(key,{base,soil:type})
    }else if(seeds[type]){
      plot.seed=type
      plot.duration=seeds[type].seconds*soils[plot.soil].factor
      plot.kernel=part(plot.base,new T.DodecahedronGeometry(.09),0xffde82,0,.095,0)
    }else{
      plot.kernel.visible=false
      plot.base.material.color.multiplyScalar(.56)
      plot.elapsed=0
      flower(plot)
    }
  }
  action.onclick=perform
  function showSelection(){
    const plot=plots.get(target), option=available()
    let text='Click the ground to select a plot'
    if(target){
      text=plot?soils[plot.soil].name+' · Select seeds':'Select soil in the hotbar'
      if(!plot && option)text=soils[inventory.held].name
      if(plot && !plot.seed && option)text=soils[plot.soil].name+' · '+seeds[inventory.held].name
      if(plot?.seed){
        const buckets=inventory.quantity('bucket')
        const status=!plot.plant?(buckets?'Needs water ('+buckets+' left)':'Buy a water bucket at the shop'):plot.elapsed>=plot.duration?'Grown':Math.ceil(plot.duration-plot.elapsed)+'s left'
        text=seeds[plot.seed].name+' · '+soils[plot.soil].name+' · '+status
      }
    }
    if(guide.textContent!==text)guide.textContent=text
    action.hidden=!option
    if(!option)return
    const pos=marker.position.clone().project(camera)
    if(Math.abs(pos.x)>1 || Math.abs(pos.y)>1 || Math.abs(pos.z)>1){action.hidden=true;return}
    if(action.dataset.label!==option[1]){
      action.dataset.label=option[1]
      action.innerHTML='<kbd>'+option[0]+'</kbd>'+option[1]
    }
    const x=(pos.x+1)*innerWidth/2,y=(1-pos.y)*innerHeight/2
    const edge=parseFloat(getComputedStyle(mode).left)
    const left=x+action.offsetWidth+50+edge<innerWidth?x+50:x-action.offsetWidth-50
    const barTop=document.querySelector('#bar').getBoundingClientRect().top
    const bottom=left<mode.offsetWidth+edge+12?mode.getBoundingClientRect().top:barTop
    action.style.left=Math.max(edge,Math.min(left,innerWidth-action.offsetWidth-edge))+'px'
    action.style.top=Math.max(edge,Math.min(bottom-action.offsetHeight-12,y-24))+'px'
  }
  return {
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
              if(plots.has(slot)||blocked(a*1.2,b*1.2)||village.floor(a*1.2,b*1.2)===null)continue
              destination=slot
              break search
            }
          }
        }
        const [gx,gz]=destination.split(',').map(Number)
        apply(destination,soil,gx*1.2,gz*1.2)
        if(seed)apply(destination,seed)
        if(elapsed!=null){
          apply(destination,'bucket')
          plots.get(destination).elapsed=elapsed
        }
      }
      this.tick(0)
    },
    get active(){return active},
    handle(e){
      if(e.code==='Tab'){
        e.preventDefault()
        if(!e.repeat)setMode(!active)
        return true
      }
      if(!active)return false
      if(e.code==='Escape'){setMode(false);return true}
      if(e.code==='KeyS' && e.repeat)return true
      const option=available()
      if(option && e.code==='Key'+option[0]){
        if(!e.repeat)perform()
        return true
      }
      return false
    },
    tick(dt){
      for(const plot of plots.values()){
        if(!plot.plant || (dt>0 && plot.elapsed>=plot.duration))continue
        plot.elapsed=Math.min(plot.duration,plot.elapsed+dt)
        const progress=plot.elapsed/plot.duration
        plot.plant.scale.setScalar(.12+.88*progress)
        plot.head.visible=progress>.65
        plot.head.scale.setScalar(Math.max(0,(progress-.65)/.35))
      }
      if(active)showSelection()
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

