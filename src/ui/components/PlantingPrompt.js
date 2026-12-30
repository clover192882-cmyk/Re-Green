import { setControlIcon } from './ControlIcons.js'
import { mobile } from '../../config/mobile.js'
import { soils } from '../../data/soils.js'
import { seeds } from '../../data/plants.js'
import { keyLabel } from '../../config/controlsConfig.js'

export function createPlantingPrompt(toggle,perform){
  const mode=document.createElement('button'), action=document.createElement('button'), guide=document.createElement('div')
  mode.id='mode'
  action.id='plotAction'
  guide.id='guide'
  document.body.append(mode,action,guide)
  mode.onclick=toggle
  action.onclick=perform
  function setMode(on){
    document.body.classList.toggle('planting',on)
    setControlIcon(mode,on?'explore':'plant',on?'Switch to exploration':'Switch to planting')
    action.hidden=true
    guide.hidden=!on
  }
  function showSelection(camera,marker,target,plot,option,inventory){
    let text=mobile.enabled?'Tap the ground to select a plot':'Click the ground to select a plot'
    if(target){
      text=plot?soils[plot.soil].name+' · Select seeds':'Select soil in the hotbar'
      if(!plot && option)text=soils[inventory.held].name
      if(plot && !plot.seed && option)text=soils[plot.soil].name+' · '+seeds[inventory.held].name
      if(plot?.seed){
        const buckets=inventory.quantity('bucket')
        const status=!plot.plant?(buckets?'Needs water ('+buckets+' left)':'Buy a water bucket at the shop'):plot.elapsed>=plot.duration?'Grown':Math.ceil(plot.duration-plot.elapsed)+'s left'
        text=seeds[plot.seed].name+' · '+soils[plot.soil].name+' · '+status
      }
    }
    if(guide.textContent!==text)guide.textContent=text
    action.hidden=!option
    if(!option)return
    const pos=marker.position.clone().project(camera)
    if(Math.abs(pos.x)>1 || Math.abs(pos.y)>1 || Math.abs(pos.z)>1){action.hidden=true;return}
    if(action.dataset.label!==option[1]){
      action.dataset.label=option[1]
      action.innerHTML='<kbd>'+keyLabel(option[0])+'</kbd>'+option[1]
    }
    const x=(pos.x+1)*innerWidth/2,y=(1-pos.y)*innerHeight/2
    const edge=parseFloat(getComputedStyle(mode).left)
    const left=x+action.offsetWidth+50+edge<innerWidth?x+50:x-action.offsetWidth-50
    const barTop=document.querySelector('#bar').getBoundingClientRect().top-24
    const bottom=left<mode.offsetWidth+edge+12?mode.getBoundingClientRect().top:barTop
    action.style.left=Math.max(edge,Math.min(left,innerWidth-action.offsetWidth-edge))+'px'
    action.style.top=Math.max(edge,Math.min(bottom-action.offsetHeight-12,y-24))+'px'
  }
  return {setMode,showSelection,hideAction(){action.hidden=true}}
}
