import * as T from 'three'
import { playerConfig as config } from '../config/gameConfig.js'

export function createCameraController(canvas,camera,player,village,garden){
  const {cameraHeight,cameraDistance,sensitivity,minPitch,maxPitch}=config
  const distance=Math.hypot(cameraHeight,cameraDistance)
  const up=new T.Vector3(0,1,0), cameraTarget=new T.Vector3()
  let yaw,pitch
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
    yaw-=e.movementX*sensitivity
    pitch=T.MathUtils.clamp(pitch+e.movementY*sensitivity,minPitch,maxPitch)
  })
  function update(){
    cameraTarget.set(player.position.x,player.floor+1,player.position.z)
    camera.position.set(0,distance*Math.sin(pitch),distance*Math.cos(pitch))
      .applyAxisAngle(up,yaw).add(cameraTarget)
    village.adjustCamera(cameraTarget,camera)
    camera.lookAt(cameraTarget)
    camera.updateMatrixWorld()
  }
  return {
    update,
    get yaw(){return yaw},
    reset(){yaw=0;pitch=Math.atan2(cameraHeight,cameraDistance)},
    snapshot(){return {yaw,pitch}},
    restore(data){yaw=data.yaw;pitch=data.pitch}
  }
}
