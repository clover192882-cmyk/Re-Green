import * as T from 'three'

// Medvil's litter uses opaque solid-color parts. Bake node transforms and
// material colors once so each pickup type needs just one material.
export function pickupGeometry(model){
  const pos=[],normals=[],colors=[]
  const bounds=new T.Box3().setFromObject(model,true)
  const center=bounds.getCenter(new T.Vector3())
  const scale=.72/Math.max(...bounds.getSize(new T.Vector3()).toArray())
  const vertex=new T.Vector3()
  model.traverse(mesh=>{
    if(!mesh.isMesh)return
    const {index,attributes}=mesh.geometry
    const normalMatrix=new T.Matrix3().getNormalMatrix(mesh.matrixWorld)
    for(let i=0;i<(index?.count??attributes.position.count);i++){
      const j=index?index.getX(i):i
      vertex.fromBufferAttribute(attributes.position,j).applyMatrix4(mesh.matrixWorld)
      pos.push((vertex.x-center.x)*scale,(vertex.y-bounds.min.y)*scale+.03,(vertex.z-center.z)*scale)
      vertex.fromBufferAttribute(attributes.normal,j).applyNormalMatrix(normalMatrix)
      normals.push(vertex.x,vertex.y,vertex.z)
      mesh.material.color.toArray(colors,colors.length)
    }
  })
  return geometry(pos,colors,normals)
}

function geometry(pos,colors,normals){
  const result=new T.BufferGeometry()
  result.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  result.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  if(normals)result.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  else result.computeVertexNormals()
  return result
}

// Cluster nearby vertices for the distant mesh. Shared positions across
// material seams collapse together to keep the silhouette closed.
export function distantGeometry(source){
  const {position,color}=source.attributes
  const clusters=new Map(),points=[],pos=[],colors=[]
  const v=new T.Vector3()
  for(let i=0;i<position.count;i++){
    v.fromBufferAttribute(position,i)
    const key=[v.x,v.y,v.z].map(x=>Math.round(x/.14)).join(',')
    if(!clusters.has(key))clusters.set(key,{center:new T.Vector3(),count:0})
    const cell=clusters.get(key)
    cell.count++
    cell.center.lerp(v,1/cell.count)
    points.push(cell.center)
  }
  for(let i=0;i<points.length;i+=3){
    const a=points[i],b=points[i+1],c=points[i+2]
    if(a===b||a===c||b===c)continue
    for(let k=i;k<i+3;k++){
      points[k].toArray(pos,pos.length)
      colors.push(color.getX(k),color.getY(k),color.getZ(k))
    }
  }
  return geometry(pos,colors)
}

export function createPickupBatches(scene,models,pickups){
  const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const batches=[]
  function batch(geometry,mat=material){
    const mesh=new T.InstancedMesh(geometry,mat,pickups.length)
    mesh.castShadow=mat===material
    // Offscreen instances follow the visible prefix for the shadow pass.
    mesh.onBeforeShadow=()=>{mesh.count=mesh.userData.total}
    mesh.onAfterShadow=()=>{mesh.count=mesh.userData.visible}
    mesh.onBeforeRender=(_renderer,_scene,camera)=>{
      if(camera.userData.reflection)mesh.count=mesh.userData.total
    }
    mesh.onAfterRender=()=>{mesh.count=mesh.userData.visible}
    batches.push(mesh)
    scene.add(mesh)
    return mesh
  }
  const types=models.map(model=>{
    const full=pickupGeometry(model)
    return {near:batch(full),far:batch(distantGeometry(full))}
  })
  const rings=batch(new T.RingGeometry(.49,.54,24).rotateX(-Math.PI/2).translate(0,.025,0),
    new T.MeshBasicMaterial({color:0xfffa99}))
  const matrices=pickups.map(item=>new T.Matrix4().makeTranslation(item.position))
  const chosen=new Array(pickups.length)
  const visible=new Array(pickups.length)
  const sphere=new T.Sphere(new T.Vector3(),.68)
  return (camera,frustum)=>{
    let dirty=false
    for(let i=0;i<pickups.length;i++){
      const item=pickups[i],type=types[item.model]
      // A two-metre buffer keeps the level stable near the boundary.
      const range=chosen[i]===type.near?14:12
      const close=camera.position.distanceToSquared(item.position)<range*range
      const next=item.visible?(close?type.near:type.far):null
      sphere.center.copy(item.position)
      sphere.center.y+=.36
      const inView=item.visible && frustum.intersectsSphere(sphere)
      if(next!==chosen[i] || inView!==visible[i])dirty=true
      visible[i]=inView
      chosen[i]=next
    }
    if(!dirty)return
    for(const mesh of batches)mesh.count=0
    for(let i=0;i<chosen.length;i++){
      const mesh=chosen[i]
      if(!mesh || !visible[i])continue
      mesh.setMatrixAt(mesh.count++,matrices[i])
      rings.setMatrixAt(rings.count++,matrices[i])
    }
    for(const mesh of batches)mesh.userData.visible=mesh.count
    for(let i=0;i<chosen.length;i++){
      const mesh=chosen[i]
      if(mesh && !visible[i])mesh.setMatrixAt(mesh.count++,matrices[i])
    }
    for(const mesh of batches){
      mesh.userData.total=mesh.count
      mesh.visible=mesh.count>0
      if(!mesh.visible)continue
      mesh.instanceMatrix.needsUpdate=true
      mesh.computeBoundingSphere()
      mesh.count=mesh.userData.visible
    }
  }
}
