import { restorationConfig } from '../config/gameConfig.js'

const { phases,perTask }=restorationConfig

// Older saves recorded only the seeded beds and which pickups were still visible.
function previousProgress(plots,litter){
  const plants=[...plots.values()].filter(plot=>plot.seed).length
  const pickups=litter.filter(visible=>!visible).length
  const completed=Math.min(phases,Math.floor(Math.min(plants,pickups)/perTask))
  const current=n=>completed===phases?perTask:Math.min(perTask,n-completed*perTask)
  return {completed,planted:current(plants),collected:current(pickups)}
}

export function createRestoration(hud,clutter,cleanup){
  let plots,progress,lookingAround=false
  const complete=()=>progress.completed===phases
  function updateClutter(){
    clutter.update(progress.completed/phases,Array.from(plots.values(),plot=>plot.base.position))
  }
  function applyPhase(){
    if(complete())cleanup.clearRemaining()
    else cleanup.ensureAvailable(perTask-progress.collected)
    updateClutter()
  }
  function record(task){
    if(progress[task]>=perTask)return
    progress[task]++
    if(progress.planted===perTask && progress.collected===perTask){
      progress.completed++
      if(!complete())progress.planted=progress.collected=0
      applyPhase()
    }
    hud.update(progress)
  }
  return {
    restore(beds,saved){
      plots=beds
      progress=saved?{...saved}:previousProgress(plots,cleanup.snapshot())
      lookingAround=false
      applyPhase()
      hud.update(progress)
    },
    snapshot:()=>({...progress}),
    updateClutter,
    plant:()=>record('planted'),
    collect:()=>record('collected'),
    get pending(){return complete() && !lookingAround},
    get lookingAround(){return lookingAround},
    lookAround(){lookingAround=complete()}
  }
}
