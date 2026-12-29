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
