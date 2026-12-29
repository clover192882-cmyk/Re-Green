import { loadModel } from '../../core/AssetLoader.js'
import { createTerrain } from '../Terrain.js'

export async function loadVillage(scene) {
  const {scene:map}=await loadModel('environments/medvil')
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
  return createTerrain(map,surfaces,obstacles)
}
