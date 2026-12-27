import { clone } from 'three/addons/utils/SkeletonUtils.js'
import * as T from 'three'
import villagers from './game_assets/Characters/villager.glb?url'
import { supplies, soils, seeds } from './supplies.js'
import './shop.css'

const catalog={
  Soil:Object.keys(soils).map((type,i)=>[type,soils[type].name,
    i?'Cuts growth time by '+Math.round((1-soils[type].factor)*100)+'%.':'Grows plants at normal speed.',[2,3,5][i]]),
  Seed:Object.keys(seeds).map((type,i)=>[type,seeds[type].name+' seed',
    'Blooms in '+seeds[type].seconds+' seconds on basic soil.',i+1]),
  Others:[
    ['bucket','Water bucket','Waters one plant. Consumed on use.',1]
  ]
}

// Existing paired counters around Medvil's market square.
const stalls=[[-2,-3.8],[2,-3.8],[-4.6,-5.6],[4.6,-5.6],[-4.7,-12.4],[4.7,-12.4]]
const paths=[[10,-11],[1,28],[-19,-11],[1,17],[-12,-12],[17,-12],[-3,5],[-4,-32],[1,-16],[-27,-13]]

async function populate(scene,loader,village){
  const {scene:model,animations}=await loader.loadAsync(villagers)
  const variants=[['Green','Idle.001'],['Blue','Idle.002'],['Red','Idle']]
  return [...stalls,...paths].map(([x,z],i)=>{
    const vendor=i<stalls.length
    const [color,idle]=variants[i%variants.length]
    const npc=clone(model.getObjectByName('Villager_'+color+'_Rig'))
    const angle=vendor?Math.atan2(x,z+9):Math.atan2(-x,-z-8)
    if(vendor){
      x-=Math.sin(angle)*1.05
      z-=Math.cos(angle)*1.05
    }
    const y=village.floor(x,z)
    if(y===null)throw new Error('Invalid villager position '+i)
    npc.position.set(x,y,z)
    npc.rotation.y=angle
    npc.scale.setScalar(vendor?1.18:1.05)
    npc.traverse(o=>{if(o.isMesh)o.castShadow=true})
    scene.add(npc)
    const mixer=new T.AnimationMixer(npc)
    const action=mixer.clipAction(animations.find(a=>a.name===idle))
    action.time=i*.31%action.getClip().duration
    action.play()
    return {npc,mixer}
  })
}

export async function createShop(scene,loader,inventory,keys,player,village){
  const people=await populate(scene,loader,village)
  const windowEl=document.createElement('dialog')
  windowEl.id='shop'
  windowEl.setAttribute('aria-label','Shop')
  windowEl.innerHTML=`
    <div class="shopTop"><strong id="balance"></strong><button aria-label="Close shop">×</button></div>
    <h2>Garden Shop</h2><nav></nav><div id="products"></div><div id="receipt" role="status"></div>`
  document.body.append(windowEl)
  const get=s=>windowEl.querySelector(s)
  get('.shopTop button').onclick=()=>windowEl.close()
  function balance(){
    get('#balance').textContent=inventory.coins+(inventory.coins===1?' coin':' coins')
  }
  function display(category){
    get('#receipt').textContent=''
    for(const b of get('nav').children)b.setAttribute('aria-pressed',b.textContent===category)
    get('#products').replaceChildren()
    for(const [type,name,effect,price] of catalog[category]){
      const row=document.createElement('div')
      row.className='product'
      row.innerHTML=`<svg viewBox="0 0 48 48">${supplies[type][1]}</svg>
        <div><strong>${name}</strong><p>${effect}</p></div>
        <span>${price} ${price===1?'coin':'coins'}</span><button>Buy</button>`
      const buy=row.querySelector('button')
      buy.onclick=()=>{
        const error=inventory.buy(type,price)
        balance()
        get('#receipt').textContent=error || 'Purchased '+name+' \u00b7 '+inventory.quantity(type)+' owned'
      }
      get('#products').append(row)
    }
  }
  for(const category of Object.keys(catalog)){
    const button=document.createElement('button')
    button.textContent=category
    button.onclick=()=>display(category)
    get('nav').append(button)
  }
  return {
    tick(dt){for(const person of people)person.mixer.update(dt)},
    get open(){return windowEl.open},
    get near(){return stalls.some(([x,z])=>Math.hypot(player.position.x-x,player.position.z-z)<2.85)},
    blocked(x,z){return people.some(({npc})=>Math.hypot(x-npc.position.x,z-npc.position.z)<.48)},
    handle(e,allowed){
      if(windowEl.open){
        if(e.code==='KeyB'&&!e.repeat)windowEl.close()
        return true
      }
      if(!allowed || !this.near || e.code!=='KeyB' || e.repeat)return false
      keys.clear()
      if(document.pointerLockElement)document.exitPointerLock()
      balance()
      display('Soil')
      windowEl.showModal()
      return true
    }
  }
}
