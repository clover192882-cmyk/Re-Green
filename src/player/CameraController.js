import * as T from 'three'
import { config as graphics } from '../config/graphicsConfig.js'
import { mobile } from '../config/mobile.js'
import { playerConfig as config } from '../config/gameConfig.js'

export function createCameraController(canvas,camera,player,village,garden){
  const {cameraHeight,cameraDistance,sensitivity,minPitch,maxPitch}=config
  const distance=Math.hypot(cameraHeight,cameraDistance)
  const up=new T.Vector3(0,1,0), cameraTarget=new T.Vector3()
  const previous=new T.Vector3()
  let yaw,pitch,phase=0,bob=0,manualPitch=false
  function resetMotion(){
    previous.copy(player.position)
    phase=bob=0
    manualPitch=false
  }
  function viewPitch(first){
    if(!garden.active || manualPitch)return pitch
    return Math.max(pitch,first ? .68 : Math.atan2(cameraHeight,cameraDistance))
  }
  function look(dx,dy){
    const first=graphics.perspective==='first'
    yaw-=dx*sensitivity
    if(dy){
      pitch=T.MathUtils.clamp(viewPitch(first)+dy*sensitivity,first?-1.45:minPitch,maxPitch)
      manualPitch=garden.active
    }
  }
  canvas.addEventListener('click',async e=>{
    if(garden.active || document.pointerLockElement===canvas || e.pointerType==='touch' || mobile.enabled)return
    try{await canvas.requestPointerLock()}catch{ /* The player can retry on the next click. */ }
  })
  document.addEventListener('mousemove',e=>{
    if(document.pointerLockElement===canvas)look(e.movementX,e.movementY)
  })
  function update(dt){
    if(!garden.active)manualPitch=false
    const distanceMoved=Math.hypot(player.position.x-previous.x,player.position.z-previous.z)
    previous.copy(player.position)
    // Use actual ground travel so blocked movement never shakes the view.
    const walking=graphics.bobbing && !garden.active && player.position.y===player.floor && distanceMoved>.0001
    if(walking)phase=(phase+distanceMoved*4.1)%(Math.PI*2)
    const amplitude=graphics.perspective==='first' ? .033 : .046
    bob=T.MathUtils.damp(bob,walking?Math.sin(phase)*amplitude:0,18,dt)
    const y=player.position.y+bob
    if(graphics.perspective==='first'){
      camera.layers.disable(2)
      camera.position.set(player.position.x,y+1.62,player.position.z)
      camera.rotation.set(-viewPitch(true),yaw,0,'YXZ')
      camera.updateMatrixWorld()
      return
    }
    camera.layers.enable(2)
    pitch=Math.max(minPitch,pitch)
    cameraTarget.set(player.position.x,y+1,player.position.z)
    // Keep the sky in the walking view and the ground in reach when planting.
    const angle=viewPitch(false)
    camera.position.set(0,distance*Math.sin(angle),distance*Math.cos(angle))
      .applyAxisAngle(up,yaw).add(cameraTarget)
    village.adjustCamera(cameraTarget,camera)
    if(!garden.active)cameraTarget.y+=.63*(1-T.MathUtils.smoothstep(angle,.20,.45))*camera.position.distanceTo(cameraTarget)/distance
    camera.lookAt(cameraTarget)
    camera.updateMatrixWorld()
  }
  return {
    update,look,
    get yaw(){return yaw},
    reset(){yaw=0;pitch=.20;resetMotion()},
    snapshot(){return {yaw,pitch}},
    restore(data){yaw=data.yaw;pitch=data.pitch;resetMotion()}
  }
}
