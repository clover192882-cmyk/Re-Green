import { options,defaults,config,saveGraphics,onGraphicsChange } from '../../config/graphicsConfig.js'

export function graphicsPanel(settings){
  const list=document.createElement('form')
  const syncInputs=[]
  list.id='graphics'
  settings.append(list)
  for(const [key,title,value,min,max,step] of options){
    const label=document.createElement('label')
    const choice=key==='perspective'
    const input=document.createElement(choice?'select':'input')
    const reading=document.createElement('span')
    input.name=key
    if(choice){
      input.add(new Option('Third person','third'))
      input.add(new Option('First person','first'))
    }else input.type=typeof value==='boolean'?'checkbox':'range'
    if(input.type==='range')Object.assign(input,{min,max,step})
    function sync(){
      if(input.type==='checkbox')input.checked=!!config[key]
      input.value=config[key]
      if(choice)reading.textContent='V'
      else if(key==='hour'){
        const hour=Math.floor(config.hour)
        const minute=Math.round((config.hour-hour)*60)
        reading.textContent=String(hour).padStart(2,'0')+':'+String(minute).padStart(2,'0')
      }else if(input.type==='range'){
        reading.textContent=config[key]+(['samples','cloudSteps'].includes(key)?'':'%')
      }
    }
    input.oninput=()=>{
      config[key]=choice?input.value:input.type==='range'?+input.value:input.checked
      sync()
      saveGraphics()
    }
    syncInputs.push(sync)
    sync()
    label.append(title,input,reading)
    list.append(label)
  }
  onGraphicsChange(()=>syncInputs.forEach(sync=>sync()))
  const reset=document.createElement('button')
  reset.type='button'
  reset.textContent='Restore defaults'
  reset.onclick=()=>{
    Object.assign(config,defaults)
    saveGraphics(true)
  }
  list.append(reset)
  return list
}
