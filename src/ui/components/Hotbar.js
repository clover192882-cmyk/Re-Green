import { items } from '../../data/items.js'
import { icons } from './ItemIcons.js'
import { inventoryConfig } from '../../config/gameConfig.js'

export function describe(item){
  if(!item)return 'Empty slot'
  const {name,detail}=items[item.type]
  return detail ? name+' · '+detail : name
}

export function drawSlot(button,i,item,open){
  const hot=i<inventoryConfig.hotbar
  button.draggable=!!item && open
  button.title=describe(item)
  const position=hot?'Hotbar '+(i+1):'Backpack '+(i+1-inventoryConfig.hotbar)
  button.setAttribute('aria-label',position+' '+button.title)
  button.innerHTML=hot?'<sup>'+(i+1)+'</sup>':''
  if(item)button.innerHTML+='<svg viewBox="0 0 48 48">'+icons[item.type]+'</svg>'
  if(item?.count)button.innerHTML+='<span class="qty">'+item.count+'</span>'
}

export function createHotbarLabel(bar){
  const label=document.createElement('span')
  label.id='hotbarName'
  label.setAttribute('role','status')
  label.hidden=true
  bar.append(label)
  let fade,slot,item
  function position(){
    if(label.hidden)return
    const center=slot.offsetLeft+slot.offsetWidth/2
    const margin=8-bar.getBoundingClientRect().left+label.offsetWidth/2
    label.style.left=Math.max(margin,Math.min(center,bar.clientWidth-margin))+'px'
  }
  function hide(){
    fade?.cancel()
    label.hidden=true
    item=null
  }
  window.addEventListener('resize',position)
  return {
    hide,
    get item(){return item},
    show(button,selected){
      hide()
      slot=button
      item=selected
      label.textContent=items[item.type].name
      label.hidden=false
      position()
      fade=label.animate([{opacity:1,offset:.85},{opacity:0}],2000)
      fade.onfinish=hide
    }
  }
}
