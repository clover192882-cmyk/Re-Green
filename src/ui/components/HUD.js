import { controls,keyLabel } from '../../config/controlsConfig.js'

export function createHUD(){
  const footer=document.querySelector('footer')
  const movement=['forward','left','back','right'].map(action=>keyLabel(controls[action])).join('')
  footer.innerHTML=`<kbd>${movement}</kbd> Move　 <kbd id="look">Click to look</kbd>　 <kbd>${keyLabel(controls.jump)}</kbd> Jump &nbsp; <kbd>${keyLabel(controls.collect)}</kbd> Pick up　 <kbd>${keyLabel(controls.inventory)}</kbd> Backpack &nbsp; <kbd>${keyLabel(controls.reset)}</kbd> Reset`
  const prompt=document.querySelector('output')
  const count=document.querySelector('#count')
  const progress=document.querySelector('progress')
  return {
    update(score,total){
      count.textContent=score+' / '+total+' collected'
      progress.max=total
      progress.value=score
    },
    showPrompt(garden,shop,cleanup){
      const complete=cleanup.complete && !shop.near
      let message=''
      if(!garden.active){
        if(complete)message='Village restored! Press '+keyLabel(controls.reset)+' to replay'
        else if(shop.near)message=keyLabel(controls.shop)+' · Shop'
        else if(cleanup.nearby())message=keyLabel(controls.collect)+' · Pick up litter'
      }
      if(prompt.textContent!==message){
        prompt.textContent=message
        prompt.classList.toggle('interaction',!!message && !complete)
      }
      prompt.hidden=!message
    }
  }
}
