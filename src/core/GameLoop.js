import { Clock } from 'three'

export function runLoop(renderer,paused,update){
  const clock=new Clock()
  renderer.setAnimationLoop(()=>{
    const elapsed=clock.getDelta()
    // Clamp physics steps but let plants advance in real playing time.
    if(!paused())update(Math.min(.05,elapsed),elapsed)
  })
}
