import { createGraphics } from './graphics.js'
import { loadVillage } from './village.js'
import { createMenus } from './menu.js'
import { createShop } from './shop.js'
import { createGarden } from './garden.js'
import { createInventory } from './inventory.js'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import hero from './game_assets/Characters/player.glb?url'
import bottle from './game_assets/Props/paduuu/Water Bottle Assets.glb?url'
import can from './game_assets/Props/paduuu/Canned food waste.glb?url'
import trash from './game_assets/Props/paduuu/Rubbish Assets.glb?url'

const prompt = document.querySelector('output')
const scene = new T.Scene()
const camera = new T.PerspectiveCamera(52,1,.05,100)
const renderer = new T.WebGLRenderer({antialias:true})
document.body.append(renderer.domElement)
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFSoftShadowMap
scene.add(new T.HemisphereLight(0xfff9ee,0xc2d5b0,1.8))
const sun = new T.DirectionalLight(0xffedbf,2.1)
sun.position.set(-9,16,7)
sun.castShadow = true
sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16})
sun.shadow.normalBias=.025
scene.add(sun)

async function start(){
  const loader=new GLTFLoader()
  const village=await loadVillage(scene,loader)
  const render=createGraphics(renderer,scene,camera,sun,village.map)
  const [model,...props]=await Promise.all([hero,bottle,can,trash].map(url=>loader.loadAsync(url)))
  const player=model.scene
  scene.add(player)
  player.traverse(o=>{if(o.isMesh)o.castShadow=true})
  const mixer=new T.AnimationMixer(player)
  const actions=Object.fromEntries(model.animations.map(c=>[c.name,mixer.clipAction(c)]))
  let current
  function play(action){
    if(action===current)return
    current?.fadeOut(.13)
    current=action
    current.reset().fadeIn(.13).play()
  }
  // Stable order preserves existing pickup IDs in autosaves.
  const litterSpots=[
    [1.4,4.6],[-4,2],[5,1],[3,-1],[-6,3],
    [11,-19],[-20,-3],[-17,-16],[-23,10],[-24,18],[7,2],[-22,2],
    [3,23],[15,-29],[29,14],[-11,-31],[11,-30],[-18,3],[7,13],
    [-19,-22],[-21,-17],[-27,9],[-14,-7],[-20,19],[5,29],[30,-5],
    [27,8],[24,21],[5,-15],[-26,1],[-23,-12],[-18,14],[13,-2],
    [7,24],[25,13],[-3,16],[-6,29],[6,-23],[-25,-7],[-10,-17]
  ]
  const items=litterSpots.map(([x,z],i)=>{
    const group=new T.Group()
    const obj=props[i%3].scene.clone()
    const box=new T.Box3().setFromObject(obj)
    const scale=.72/Math.max(...box.getSize(new T.Vector3()).toArray())
    obj.scale.multiplyScalar(scale)
    obj.position.addScaledVector(box.getCenter(new T.Vector3()),-scale)
    obj.position.y+=(box.max.y-box.min.y)*scale/2+.03
    obj.traverse(o=>{if(o.isMesh)o.castShadow=true})
    const ring=new T.Mesh(new T.RingGeometry(.49,.54,36),new T.MeshBasicMaterial({color:0xfffa99}))
    ring.rotation.x=-Math.PI/2
    ring.position.y=.025
    group.add(obj,ring)
    const ground=village.floor(x,z)
    if(ground===null)throw new Error('Invalid litter spot '+i)
    group.position.set(x,ground,z)
    scene.add(group)
    return group
  })
  const keys=new Set()
  const inventory=createInventory(keys)
  const shop=await createShop(scene,loader,inventory,keys,player,village)
  const garden=createGarden(scene,camera,renderer.domElement,inventory,keys,shop.blocked,village)
  const distance=Math.hypot(2.6,5.3)
  let floor=village.floor(0,6)
  let yaw,pitch,verticalSpeed,score
  function update(){
    document.querySelector('#count').textContent=score+' / '+items.length+' collected'
    document.querySelector('progress').max=items.length
    document.querySelector('progress').value=score
  }
  function reset(){
    garden.reset()
    inventory.reset()
    keys.clear()
    verticalSpeed=0
    score=yaw=0
    pitch=Math.atan2(2.6,5.3)
    floor=village.floor(0,6)
    player.position.set(0,floor,6)
    player.rotation.y=Math.PI
    items.forEach(o=>o.visible=true)
    mixer.stopAllAction()
    current=null
    play(actions.Idle)
    update()
  }
  reset()
  const menus=await createMenus(keys,()=>({
    map:'medvil',inventory:inventory.snapshot(),plots:garden.snapshot(),litter:items.map(o=>o.visible),
    position:player.position.toArray(),rotation:player.rotation.y,yaw,pitch,verticalSpeed
  }),data=>{
    inventory.restore(data.inventory)
    garden.restore(data.plots,data.map!=='medvil')
    items.forEach((o,i)=>o.visible=data.litter[i] ?? true)
    score=items.filter(o=>!o.visible).length
    update()
    if(data.map!=='medvil')return
    player.position.fromArray(data.position)
    floor=village.floor(player.position.x,player.position.z)
    player.rotation.y=data.rotation
    yaw=data.yaw
    pitch=data.pitch
    verticalSpeed=data.verticalSpeed
  })
  function nearby(){
    let best=null,d=1.65
    for(const item of items){
      const dist=item.position.distanceTo(player.position)
      if(item.visible && dist<d){best=item;d=dist}
    }
    return best
  }
  window.onkeydown=e=>{
    if(!shop.open && !inventory.open && menus.handle(e))return
    if(shop.handle(e,!garden.active && !inventory.open))return
    if(inventory.handle(e))return
    if(garden.handle(e))return
    keys.add(e.code)
    if(e.code==='Space')e.preventDefault()
    if(e.repeat)return
    if(e.code==='KeyR')reset()
    if(e.code==='Space' && player.position.y===floor && verticalSpeed===0)verticalSpeed=6
    if(!garden.active && e.code==='KeyC'){
      const item=nearby()
      if(!item)return
      if(!inventory.add(['bottle','can','bag'][items.indexOf(item)%3]))return
      item.visible=false
      score++
      update()
    }
  }
  window.onkeyup=e=>keys.delete(e.code)
  window.onblur=()=>keys.clear()
  const canvas=renderer.domElement
  const hint=document.querySelector('#look')
  canvas.addEventListener('click',async ()=>{
    if(garden.active || document.pointerLockElement===canvas)return
    try{
      await canvas.requestPointerLock()
    }catch{
      hint.textContent='Click again to look'
    }
  })
  document.addEventListener('pointerlockchange',()=>{
    hint.textContent=document.pointerLockElement===canvas?'Esc to release':'Click to look'
  })
  document.addEventListener('mousemove',e=>{
    if(document.pointerLockElement!==canvas)return
    yaw-=e.movementX*.003
    pitch=T.MathUtils.clamp(pitch+e.movementY*.003,-.13,1.35)
  })
  const clock=new T.Clock(), up=new T.Vector3(0,1,0)
  const movement=new T.Vector3()
  const cameraTarget=new T.Vector3()
  renderer.setAnimationLoop(()=>{
    const elapsed=clock.getDelta()
    const dt=Math.min(.05,elapsed)
    if(menus.active || inventory.open || shop.open)return
    shop.tick(dt)
    movement.set(keys.has('KeyD')-keys.has('KeyA'),0,keys.has('KeyS')-keys.has('KeyW')).normalize().applyAxisAngle(up,yaw)
    const height=player.position.y-floor
    if(movement.lengthSq()){
      for(const axis of ['x','z']){
        const pos=player.position
        const previous=pos[axis]
        pos[axis]+=movement[axis]*dt*3.6
        const next=village.floor(pos.x,pos.z)
        if(next===null || Math.abs(next-floor)>.35 || shop.blocked(pos.x,pos.z))pos[axis]=previous
        else floor=next
      }
    }
    if(movement.lengthSq())player.rotation.y=Math.atan2(movement.x,movement.z)

    const gravity=18
    player.position.y=floor+Math.max(0,height+verticalSpeed*dt-.5*gravity*dt*dt)
    verticalSpeed=player.position.y>floor?verticalSpeed-gravity*dt:0
    play(movement.lengthSq() && player.position.y===floor ? actions.Walk : actions.Idle)
    mixer.update(dt)
    cameraTarget.set(player.position.x,floor+1,player.position.z)
    camera.position.set(0,distance*Math.sin(pitch),distance*Math.cos(pitch))
      .applyAxisAngle(up,yaw).add(cameraTarget)
    village.adjustCamera(cameraTarget,camera)
    camera.lookAt(cameraTarget)
    camera.updateMatrixWorld()
    garden.tick(elapsed)
    const complete=score===items.length && !shop.near
    const message=garden.active?'':complete?'Village restored! Press R to replay':shop.near?'B  \u00b7  Shop':nearby()?'C  \u00b7  Pick up litter':''
    if(prompt.textContent!==message){
      prompt.textContent=message
      prompt.classList.toggle('interaction',!!message && !complete)
    }
    prompt.hidden=!message
    render(dt)
  })
}
start().catch(error=>{prompt.textContent='Could not load models. See console.';console.error(error)})
