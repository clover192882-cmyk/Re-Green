import { options,defaults,config,saveGraphics } from '../../config/graphicsConfig.js'

export function graphicsPanel(settings){
  const list=document.createElement('form')
  const syncInputs=[]
  list.id='graphics'
  settings.append(list)
  for(const [key,title,value,min,max,step] of options){
    const label=document.createElement('label')
    const input=document.createElement('input')
    const reading=document.createElement('span')
    input.name=key
    input.type=typeof value==='boolean'?'checkbox':'range'
    if(input.type==='range')Object.assign(input,{min,max,step})
    function sync(){
      input.checked=!!config[key]
      input.value=config[key]
      reading.textContent=input.type==='range'?config[key]+(key==='samples'?'':'%'):''
    }
    input.oninput=()=>{
      config[key]=input.type==='range'?+input.value:input.checked
      sync()
      saveGraphics()
    }
    syncInputs.push(sync)
    sync()
    label.append(title,input,reading)
    list.append(label)
  }
  const reset=document.createElement('button')
  reset.type='button'
  reset.textContent='Restore defaults'
  reset.onclick=()=>{
    Object.assign(config,defaults)
    syncInputs.forEach(sync=>sync())
    saveGraphics(true)
  }
  list.append(reset)
  return list
}
