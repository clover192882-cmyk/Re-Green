import * as T from 'three'

// Bin complete triangles by their centers. Bounds include all three corners,
// even when a triangle extends beyond its cell. Keep all indices available to
// raycasts and shadow passes, drawing only the visible prefix for the camera.
export function partition(mesh){
  const geometry=mesh.geometry
  const {index,attributes:{position}}=geometry
  const cells=new Map(),cellSize=8
  const vertices=[new T.Vector3(),new T.Vector3(),new T.Vector3()]
  for(let i=0;i<index.count;i+=3){
    let x=0,z=0
    for(let j=0;j<3;j++){
      const v=vertices[j].fromBufferAttribute(position,index.getX(i+j)).applyMatrix4(mesh.matrixWorld)
      x+=v.x
      z+=v.z
    }
    const key=Math.floor(x/(3*cellSize))+','+Math.floor(z/(3*cellSize))
    if(!cells.has(key))cells.set(key,{indices:[],box:new T.Box3()})
    const cell=cells.get(key)
    for(let j=0;j<3;j++){
      cell.box.expandByPoint(vertices[j])
      cell.indices.push(index.getX(i+j))
    }
  }
  index.setUsage(T.DynamicDrawUsage)
  // Main-only, shared, mirror-only and hidden cells. Both cameras can
  // draw one contiguous range, while the shadow pass sees every index.
  let mainEnd=index.count,reflectionStart=0,reflectionEnd=0
  mesh.onBeforeRender=(_renderer,_scene,camera)=>{
    if(camera.userData.reflection)geometry.setDrawRange(reflectionStart,reflectionEnd-reflectionStart)
    else geometry.setDrawRange(0,mainEnd)
  }
  mesh.onAfterRender=()=>geometry.setDrawRange(0,index.count)
  return (frustum,reflected)=>{
    let dirty=false
    for(const cell of cells.values()){
      const main=frustum.intersectsBox(cell.box)
      const mirror=reflected?.intersectsBox(cell.box)
      const group=main?(mirror?1:0):(mirror?2:3)
      if(group!==cell.group)dirty=true
      cell.group=group
    }
    if(!dirty)return
    let cursor=0
    for(let group=0;group<4;group++){
      for(const cell of cells.values()){
        if(cell.group!==group)continue
        index.array.set(cell.indices,cursor)
        cursor+=cell.indices.length
      }
      if(group===0)reflectionStart=cursor
      if(group===1)mainEnd=cursor
      if(group===2)reflectionEnd=cursor
    }
    index.needsUpdate=true
  }
}

export function createVisibility(map,trash){
  const frustum=new T.Frustum(),matrix=new T.Matrix4()
  const update=['Island_Terrain','Village_Vegetation'].map(name=>partition(map.getObjectByName(name)))
  return (camera,reflected)=>{
    matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    frustum.setFromProjectionMatrix(matrix)
    for(const apply of update)apply(frustum,reflected)
    trash.update(camera,frustum)
  }
}
