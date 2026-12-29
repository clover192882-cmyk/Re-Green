import * as T from 'three'
import { loadModel } from '../core/AssetLoader.js'
import { createPickupBatches } from '../graphics/PickupBatches.js'
import { litterSpots } from '../data/spawnPoints.js'
import { items,litterTypes } from '../data/items.js'

export async function spawnTrash(scene,village){
  const props=await Promise.all(litterTypes.map(type=>loadModel('props/'+items[type].model)))
  // Pickup ordering stays independent of the compacted GPU instance buffers.
  const pickups=litterSpots.map(([x,z],i)=>{
    const model=i%litterTypes.length
    const ground=village.floor(x,z)
    if(ground===null)throw new Error('Invalid litter spot '+i)
    return {position:new T.Vector3(x,ground,z),model,userData:{type:litterTypes[model]},visible:true}
  })
  return {pickups,update:createPickupBatches(scene,props.map(p=>p.scene),pickups)}
}
