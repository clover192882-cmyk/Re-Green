import * as T from 'three'

export function createAnimation(player,clips){
  const mixer=new T.AnimationMixer(player)
  const actions=Object.fromEntries(clips.map(c=>[c.name,mixer.clipAction(c)]))
  let current
  function play(action){
    if(action===current)return
    current?.fadeOut(.13)
    current=action
    current.reset().fadeIn(.13).play()
  }
  return {
    reset(){
      mixer.stopAllAction()
      current=null
      play(actions.Idle)
    },
    update(dt,walking,pace=1){
      actions.Walk.timeScale=pace
      play(walking?actions.Walk:actions.Idle)
      mixer.update(dt)
    }
  }
}
