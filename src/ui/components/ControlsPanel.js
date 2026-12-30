import { controlIcon } from './ControlIcons.js'
import { controls,keyLabel } from '../../config/controlsConfig.js'
import { mobile } from '../../config/mobile.js'

export function controlsPanel(settings){
  const list=document.createElement('article')
  list.id='controls'
  list.innerHTML='<label>Enable mobile controls<input type="checkbox" name="mobileControls"></label>'
  const checkbox=list.querySelector('input')
  checkbox.checked=mobile.enabled
  checkbox.onchange=()=>{mobile.enabled=checkbox.checked}
  const groups={
    'Movement and camera':[
      ['Move forward','forward'],['Move left','left'],['Move backward','back'],['Move right','right'],
      ['Jump','jump'],['Sprint (hold)','sprint'],['Switch perspective','perspective'],['Capture mouse','Click scene'],
      ['Look around','Move mouse'],['Release mouse','Esc']
    ],
    'Exploration and backpack':[
      ['Pick up litter','collect'],['Open or close shop','shop'],['Open or close backpack','inventory'],
      ['Select hotbar slot','1 - 5'],['Move or swap items','Drag and drop'],['Recycle litter','Right-click item'],
      ['Reset game and save','reset']
    ],
    'Planting':[
      ['Planting or exploration','mode'],['Move while planting','WASD'],['Look around','Drag scene'],
      ['Select ground','Left click'],['Place soil','soil'],
      ['Plant seed','plant'],['Shower','water']
    ],
    'Menus':[
      ['Pause, resume or close','pause'],['Navigate menu','Up / Down'],['Confirm choice','Enter / Space']
    ],
    'Mobile controls':[
      ['Move','Left stick'],['Look around','Swipe scene'],['Use an action','Tap button'],
      ['Jump','Tap arrow','jump'],['Sprint on or off','Tap runner','sprint'],
      ['First person','Tap eye','first'],['Third person','Tap portrait','third'],
      ['Planting','Tap sprout','plant'],['Explore','Tap compass','explore'],
      ['Select plot','Tap ground'],['Move item','Tap two slots'],['Recycle litter','Select, then Recycle']
    ]
  }
  for(const [title,rows] of Object.entries(groups)){
    const heading=document.createElement('h3')
    heading.textContent=title
    list.append(heading)
    for(const [name,key,icon] of rows){
      const row=document.createElement('p'),value=document.createElement('kbd')
      value.textContent=controls[key]?keyLabel(controls[key]):key
      if(icon)value.insertAdjacentHTML('afterbegin',controlIcon(icon))
      row.append(name,value)
      list.append(row)
    }
  }
  settings.append(list)
  return list
}
