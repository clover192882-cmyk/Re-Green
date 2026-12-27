import * as T from 'three'
import medvil from './game_assets/Environments/medvil.glb?url'

export async function loadVillage(scene,loader){
  const {scene:map}=await loader.loadAsync(medvil)
  map.getObjectByName('UCX_Island_Terrain').removeFromParent()
  map.scale.setScalar(.4)
  map.rotation.y=Math.PI
  map.traverse(o=>{
    if(!o.isMesh)return
    o.receiveShadow=true
    o.castShadow=!o.name.includes('Water')
  })
  scene.add(map)
  map.updateMatrixWorld(true)
  const meshes=(...names)=>names.map(n=>map.getObjectByName(n))
  const surfaces=meshes('Island_Terrain','Village_Paths','Bridge','River_Water')
  const obstacles=meshes('Village_Buildings','Village_Props')
  const cameraMeshes=[...obstacles,...surfaces]
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
  ray.layers.enable(1)
  function height(x,z){
    ray.ray.origin.set(x,30,z)
    const hit=ray.intersectObjects(surfaces,false)[0]
    if(!hit || hit.object.name==='River_Water' || hit.face.normal.y<.35 && hit.object.name==='Bridge')return null
    return hit.point.y
  }
  map.position.y=-height(0,0)
  map.updateMatrixWorld(true)
  const river=map.getObjectByName('River_Water')
  const waterline=new T.Box3().setFromObject(river).max.y
  function floor(x,z){
    const y=height(x,z)
    if(y===null || y<waterline+.1)return null
    ray.ray.origin.y=y+2
    const obstacle=ray.intersectObjects(obstacles,false)[0]
    if(obstacle && obstacle.point.y>y+.22)return null
    return y
  }
  const sight=new T.Raycaster()
  sight.layers.enable(1)
  const direction=new T.Vector3()
  function adjustCamera(target,camera){
    direction.subVectors(camera.position,target)
    sight.far=direction.length()
    sight.set(target,direction.normalize())
    const hit=sight.intersectObjects(cameraMeshes,false)[0]
    if(hit)camera.position.copy(target).addScaledVector(direction,Math.max(.4,hit.distance-.24))
  }
  return {map,floor,adjustCamera,pick:ray=>ray.intersectObjects(surfaces,false)[0]?.point}
}
