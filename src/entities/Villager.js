import { clone } from 'three/addons/utils/SkeletonUtils.js'
import * as T from 'three'
import { loadModel } from '../core/AssetLoader.js'
import { stalls,paths } from '../data/spawnPoints.js'
import { interaction } from '../config/gameConfig.js'

export async function populate(scene,village){
  const {scene:model,animations}=await loadModel('characters/villager')
  const variants=[['Green','Idle.001'],['Blue','Idle.002'],['Red','Idle']]
  const people=[...stalls,...paths].map(([x,z],i)=>{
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
  return {
    tick(dt){for(const person of people)person.mixer.update(dt)},
    blocked(x,z){return people.some(({npc})=>Math.hypot(x-npc.position.x,z-npc.position.z)<interaction.npcRadius)}
  }
}
