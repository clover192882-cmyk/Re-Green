import { restorationConfig } from '../../config/gameConfig.js'
import { mobile } from '../../config/mobile.js'
import { controls,keyLabel } from '../../config/controlsConfig.js'

export function createHUD(){
  const prompt=document.querySelector('output')
  const count=document.querySelector('#count')
  const progress=document.querySelector('#greenProgress')
  const plants=document.querySelector('#planted')
  const rubbish=document.querySelector('#collected')
  const {phases,perTask}=restorationConfig
  progress.max=phases*2*perTask
  return {
    update({completed,planted,collected}){
      const phase=Math.min(completed+1,phases)
      count.textContent='Phase '+phase+'/'+phases
      plants.textContent='Planted '+planted+'/'+perTask
      rubbish.textContent='Rubbish '+collected+'/'+perTask
      plants.classList.toggle('done',planted===perTask)
      rubbish.classList.toggle('done',collected===perTask)
      progress.value=(phase-1)*2*perTask+planted+collected
    },
    showPrompt(garden,shop,cleanup){
      let message=''
      if(!garden.active && !mobile.enabled){
        if(shop.near)message=keyLabel(controls.shop)+' · Shop'
        else if(cleanup.nearby())message=keyLabel(controls.collect)+' · Pick up litter'
      }
      if(prompt.textContent!==message){
        prompt.textContent=message
        prompt.classList.toggle('interaction',!!message)
      }
      prompt.hidden=!message
    }
  }
}
