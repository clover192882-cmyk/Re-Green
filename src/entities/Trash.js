import * as T from 'three'
import { loadModel } from '../core/AssetLoader.js'
import { litterSpots } from '../data/spawnPoints.js'
import { items,litterTypes } from '../data/items.js'

export async function spawnTrash(scene,village){
  const props=await Promise.all(litterTypes.map(type=>loadModel('props/'+items[type].model)))
  return litterSpots.map(([x,z],i)=>{
    const group=new T.Group()
    const index=i%litterTypes.length
    group.userData.type=litterTypes[index]
    const obj=props[index].scene.clone()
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
}
