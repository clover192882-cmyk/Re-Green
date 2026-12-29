import * as T from 'three'

// Reflect the eye and forward vector in the river plane. The oblique near
// plane removes submerged geometry without recompiling scene materials.
export function mirrorCamera(camera,mirror,height){
  const forward=camera.getWorldDirection(new T.Vector3())
  forward.y*=-1
  mirror.position.copy(camera.position)
  mirror.position.y=2*height-camera.position.y
  mirror.lookAt(forward.add(mirror.position))
  mirror.updateMatrixWorld()
  const plane=new T.Plane(new T.Vector3(0,1,0),-height).applyMatrix4(mirror.matrixWorldInverse)
  const clip=new T.Vector4(...plane.normal.toArray(),plane.constant)
  const farCorner=new T.Vector4(Math.sign(clip.x),Math.sign(clip.y),1,1)
    .applyMatrix4(camera.projectionMatrixInverse)
  const dot=clip.dot(farCorner)
  if(dot<=.0001)return false
  clip.multiplyScalar(2/dot)
  const p=mirror.projectionMatrix.copy(camera.projectionMatrix).elements
  p[2]=clip.x
  p[6]=clip.y
  p[10]=clip.z+1
  p[14]=clip.w
  mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert()
  return true
}

export function createReflection(river,camera,target,settings,shared){
  const mirror=new T.PerspectiveCamera()
  mirror.layers.enable(2)
  mirror.userData.reflection=true
  const height=new T.Box3().setFromObject(river,true).max.y
  const buffer=new T.WebGLRenderTarget(1,1,{type:target.texture.type})
  const projection=new T.Matrix4(),frustum=new T.Frustum()
  const {attributes:{position},index}=river.geometry
  const bounds=[],point=new T.Vector3()
  for(let i=0;i<index.count;i+=6){
    const box=new T.Box3()
    for(let j=i;j<Math.min(i+6,index.count);j++){
      box.expandByPoint(point.fromBufferAttribute(position,index.getX(j)).applyMatrix4(river.matrixWorld))
    }
    bounds.push(box)
  }
  shared.mirrorMap={value:buffer.texture}
  shared.mirrorMatrix={value:projection}
  shared.hasReflection={value:false}
  const reflected=new T.Frustum()
  function prepare(){
    if(!settings.reflections.value || camera.position.y<=height)return
    frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    if(!bounds.some(box=>frustum.intersectsBox(box)) || !mirrorCamera(camera,mirror,height))return
    projection.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
    return reflected.setFromProjectionMatrix(projection)
  }
  function render(renderer,scene){
    const scale=Math.min(.5,768/Math.max(target.width,target.height))
    buffer.setSize(Math.ceil(target.width*scale),Math.ceil(target.height*scale))
    const shadows=renderer.shadowMap.autoUpdate,alpha=renderer.getClearAlpha()
    try{
      renderer.shadowMap.autoUpdate=false
      renderer.setClearAlpha(0)
      renderer.setRenderTarget(buffer)
      renderer.render(scene,mirror)
      shared.hasReflection.value=true
    }finally{
      renderer.shadowMap.autoUpdate=shadows
      renderer.setClearAlpha(alpha)
    }
  }
  return {prepare,render}
}
