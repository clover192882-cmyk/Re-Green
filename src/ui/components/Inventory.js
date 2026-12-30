import { mobile } from '../../config/mobile.js'
import { items as definitions } from '../../data/items.js'
import { controls,keyLabel } from '../../config/controlsConfig.js'
import { inventoryConfig as config } from '../../config/gameConfig.js'
import { drawSlot,describe,createHotbarLabel } from './Hotbar.js'

export function createInventoryUI(keys,inventory){
  const root=document.createElement('div')
  root.id='inventory'
  root.innerHTML=`
    <div id="pack" hidden>
      <div class="packTitle">Backpack <span id="coins"></span><button id="closePack" aria-label="Close backpack">×</button></div>
      <div id="grid"></div>
      <div id="details" aria-live="polite"></div>
    </div>
    <div id="bar"><button id="more" title="Backpack (${keyLabel(controls.inventory)})" aria-label="Open backpack">...</button></div>
    <div id="actions" hidden></div>`
  document.body.append(root)
  const get=id=>root.querySelector('#'+id)
  const pack=get('pack'), menu=get('actions'), more=get('more')
  let source=null,pending=null
  const {items}=inventory
  root.style.setProperty('--columns',config.columns)
  const slots=items.map((_,i)=>{
    const b=document.createElement('button')
    b.className='slot'
    if(i<config.hotbar)get('bar').insertBefore(b,more)
    else get('grid').append(b)
    b.onclick=()=>{
      if(!mobile.enabled || pack.hidden)return select(i)
      const from=pending
      pending=null
      if(from!==null && from!==i)return inventory.swap(from,i)
      if(from===null && items[i])pending=i
      select(i)
    }
    b.oncontextmenu=e=>{
      e.preventDefault()
      if(pack.hidden)return
      select(i)
      const item=items[i]
      if(!definitions[item?.type]?.recyclable)return
      const button=document.createElement('button')
      button.textContent='Recycle (+'+config.recycleReward+' coin)'
      button.onclick=()=>{
        if(items[i]!==item)return
        inventory.recycle(i)
      }
      menu.replaceChildren(button)
      menu.hidden=false
      const edge=parseFloat(getComputedStyle(root).paddingLeft)
      menu.style.left=Math.max(edge,Math.min(e.clientX,innerWidth-menu.offsetWidth-edge))+'px'
      menu.style.top=Math.max(edge,Math.min(e.clientY,innerHeight-menu.offsetHeight-edge))+'px'
    }
    b.ondragstart=e=>{
      if(pack.hidden || !items[i])return e.preventDefault()
      source=i
      e.dataTransfer.setData('text/plain',String(i))
      e.dataTransfer.effectAllowed='move'
      select(i)
    }
    b.ondragover=e=>{
      if(source===null)return
      e.preventDefault()
      b.classList.add('target')
    }
    b.ondragleave=()=>b.classList.remove('target')
    b.ondragend=cancelDrag
    b.ondrop=e=>{
      e.preventDefault()
      if(source===null)return
      inventory.swap(source,i)
      cancelDrag()
    }
    return b
  })
  const label=createHotbarLabel(get('bar'))
  function cancelDrag(){
    source=null
    slots.forEach(b=>b.classList.remove('target'))
  }
  function select(i,announce=true){
    menu.hidden=true
    inventory.select(i)
    slots.forEach((b,n)=>b.classList.toggle('selected',n===i))
    const item=items[i]
    if(!pack.hidden || !item || i>=config.hotbar)label.hide()
    else if(announce)label.show(slots[i],item)
    else if(item!==label.item)label.hide()
    if(mobile.enabled && !pack.hidden){
      const details=get('details')
      details.textContent=pending===null?'Tap an item to move it':describe(item)+' - Tap destination'
      if(definitions[item?.type]?.recyclable){
        const recycle=document.createElement('button')
        recycle.textContent='Recycle +'+config.recycleReward
        recycle.onclick=()=>{pending=null;inventory.recycle(i)}
        details.replaceChildren(describe(item)+' ',recycle)
      }
      return
    }
    const hint=definitions[item?.type]?.recyclable?'Right-click to recycle':item?.type==='bucket'?'One bucket waters one plant':'Select in hotbar to plant'
    get('details').textContent=item?describe(item)+' · '+hint:'Drag items between slots'
  }
  function render(){
    const {coins,selected}=inventory
    slots.forEach((b,i)=>drawSlot(b,i,items[i],!pack.hidden && !mobile.enabled))
    get('coins').textContent=coins+(coins===1?' coin':' coins')
    select(selected,false)
  }
  function toggle(){
    pending=null
    keys.clear()
    cancelDrag()
    pack.hidden=!pack.hidden
    more.hidden=!pack.hidden
    document.body.classList.toggle('packing',!pack.hidden)
    if(!pack.hidden && document.pointerLockElement)document.exitPointerLock()
    if(pack.hidden && inventory.selected>=config.hotbar)inventory.select(0)
    render()
  }
  more.onclick=get('closePack').onclick=toggle
  document.addEventListener('pointerdown',e=>{
    if(!menu.contains(e.target))menu.hidden=true
  })
  inventory.subscribe(render)
  render()
  return {
    get open(){return !pack.hidden},
    handle(e){
      if(e.code===controls.inventory||(e.code==='Escape'&&!pack.hidden)){
        e.preventDefault()
        if(!e.repeat){
          if(e.code==='Escape'&&!menu.hidden)menu.hidden=true
          else toggle()
        }
        return true
      }
      const digit=Number(e.code.replace('Digit',''))
      if(!e.repeat && digit>=1 && digit<=config.hotbar)select(digit-1)
      return !pack.hidden
    }
  }
}
