import * as T from 'three'
import { loadModel } from '../core/AssetLoader.js'
import { createAnimation } from './PlayerAnimation.js'
import { playerConfig as config } from '../config/gameConfig.js'
import { controls } from '../config/controlsConfig.js'

export async function createPlayer(scene,village,blocked){
  const model=await loadModel('characters/player')
  const player=model.scene
  scene.add(player)
  player.traverse(o=>{if(o.isMesh){o.castShadow=true;o.layers.set(2)}})
  const animation=createAnimation(player,model.animations)
  const movement=new T.Vector3(), up=new T.Vector3(0,1,0)
  let floor,verticalSpeed
  function tick(dt,keys,yaw,stick,touchSprint){
    const sprinting=touchSprint || keys.has(controls.sprint) || keys.has(controls.sprintRight)
    const pace=sprinting?config.sprintMultiplier:1
    movement.set(keys.has(controls.right)-keys.has(controls.left)+stick.x,0,
      keys.has(controls.back)-keys.has(controls.forward)+stick.y).clampLength(0,1).applyAxisAngle(up,yaw)
    const height=player.position.y-floor
    if(movement.lengthSq()){
      for(const axis of ['x','z']){
        const pos=player.position
        const previous=pos[axis]
        pos[axis]+=movement[axis]*dt*config.speed*pace
        const next=village.floor(pos.x,pos.z)
        if(next===null || Math.abs(next-floor)>config.maxStep || blocked(pos.x,pos.z))pos[axis]=previous
        else floor=next
      }
    }
    if(movement.lengthSq())player.rotation.y=Math.atan2(movement.x,movement.z)

    const {gravity}=config
    player.position.y=floor+Math.max(0,height+verticalSpeed*dt-.5*gravity*dt*dt)
    verticalSpeed=player.position.y>floor?verticalSpeed-gravity*dt:0
    animation.update(dt,movement.lengthSq() && player.position.y===floor,pace)
  }
  return {
    tick,
    position:player.position,
    get floor(){return floor},
    jump(){
      if(player.position.y===floor && verticalSpeed===0)verticalSpeed=config.jumpSpeed
    },
    reset(){
      verticalSpeed=0
      floor=village.floor(0,6)
      player.position.set(0,floor,6)
      player.rotation.y=Math.PI
      animation.reset()
    },
    snapshot(){return {position:player.position.toArray(),rotation:player.rotation.y,verticalSpeed}},
    restore(data){
      player.position.fromArray(data.position)
      floor=village.floor(player.position.x,player.position.z)
      player.rotation.y=data.rotation
      verticalSpeed=data.verticalSpeed
    }
  }
}
