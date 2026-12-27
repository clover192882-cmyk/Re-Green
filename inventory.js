import './inventory.css'

import { supplies } from './supplies.js'

const icons = {
  ...supplies,
  bottle: ['Plastic bottle','<rect x="18" y="3" width="12" height="6" rx="2" fill="#67eec5"/><path fill="#b5ecff" d="M19 10h10v4l6 6v21q0 4-5 4H18q-5 0-5-4V20l6-6z"/><path fill="#439cca" d="M13 24h22v12H13z"/>'],
  can: ['Metal can','<rect x="10" y="6" width="28" height="36" rx="5" fill="#e6ebda"/><path fill="#ed794e" d="M10 13h28v23H10z"/><circle cx="24" cy="24" r="7" fill="#ffdf8e"/>'],
  bag: ['Rubbish bag','<path fill="#99a6be" d="M15 5h18l-5 10Q55 43 30 44H18Q-7 43 20 15z"/><path stroke="#f8d986" stroke-width="4" d="M16 15h16"/><path stroke="#d2deef" stroke-width="4" fill="none" d="M19 23q-7 8-5 13"/>']
}
const recyclable=new Set(['can','bottle','bag'])

export function createInventory(keys){
  const root=document.createElement('div')
  root.id='inventory'
  root.innerHTML=`
    <div id="pack" hidden>
      <div class="packTitle">Backpack <span id="coins"></span><button id="closePack" aria-label="Close backpack">×</button></div>
      <div id="grid"></div>
      <div id="details" aria-live="polite"></div>
    </div>
    <div id="bar"><button id="more" title="Backpack (I)" aria-label="Open backpack">...</button></div>
    <div id="actions" hidden></div>`
  document.body.append(root)
  const get=id=>root.querySelector('#'+id)
  const pack=get('pack'), menu=get('actions'), more=get('more')
  let selected=0, coins=0, source=null
  const items=Array(105).fill(null)
  const slots=items.map((_,i)=>{
    const b=document.createElement('button')
    b.className='slot'
    if(i<5)get('bar').insertBefore(b,more)
    else get('grid').append(b)
    b.onclick=()=>select(i)
    b.oncontextmenu=e=>{
      e.preventDefault()
      if(pack.hidden)return
      select(i)
      const item=items[i]
      if(!recyclable.has(item?.type))return
      const button=document.createElement('button')
      button.textContent='Recycle (+1 coin)'
      button.onclick=()=>{
        if(items[i]!==item)return
        coins++
        items[i]=null
        render()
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
      const old=items[i]
      items[i]=items[source]
      items[source]=old
      cancelDrag()
      selected=i
      render()
    }
    return b
  })
  function cancelDrag(){
    source=null
    slots.forEach(b=>b.classList.remove('target'))
  }
  function select(i){
    menu.hidden=true
    selected=i
    slots.forEach((b,n)=>b.classList.toggle('selected',n===i))
    const item=items[i]
    const hint=recyclable.has(item?.type)?'Right-click to recycle':item?.type==='bucket'?'One bucket waters one plant':'Select in hotbar to plant'
    get('details').textContent=item?icons[item.type][0]+' ? '+hint:'Drag items between slots'
  }
  function render(){
    slots.forEach((b,i)=>{
      const item=items[i]
      b.draggable=!!item && !pack.hidden
      b.title=item?icons[item.type][0]:'Empty slot'
      b.setAttribute('aria-label',(i<5?'Hotbar '+(i+1):'Backpack '+(i-4))+' '+b.title)
      b.innerHTML=(i<5?'<sup>'+(i+1)+'</sup>':'')+(item?'<svg viewBox="0 0 48 48">'+icons[item.type][1]+'</svg>':'')+(item?.equipped?'<b>✓</b>':'')
      if(item?.count)b.innerHTML+='<span class="qty">'+item.count+'</span>'
    })
    get('coins').textContent=coins+(coins===1?' coin':' coins')
    select(selected)
  }
  function toggle(){
    keys.clear()
    cancelDrag()
    pack.hidden=!pack.hidden
    more.hidden=!pack.hidden
    document.body.classList.toggle('packing',!pack.hidden)
    if(!pack.hidden && document.pointerLockElement)document.exitPointerLock()
    if(pack.hidden && selected>=5)selected=0
    render()
  }
  more.onclick=get('closePack').onclick=toggle
  document.addEventListener('pointerdown',e=>{
    if(!menu.contains(e.target))menu.hidden=true
  })
  return {
    snapshot(){return {items,coins,selected}},
    restore(saved){
      items.splice(0,items.length,...saved.items)
      coins=saved.coins
      selected=saved.selected
      render()
    },
    get held(){return items[selected]?.type},
    get coins(){return coins},
    quantity(type){return items.find(item=>item?.type===type)?.count || 0},
    buy(type,price){
      if(coins<price)return 'Not enough coins'
      const index=items.findIndex(item=>item?.type===type)
      if(index>=0)items[index].count++
      else{
        const slot=items.indexOf(null)
        if(slot<0)return 'Backpack full'
        items[slot]={type,count:1}
      }
      coins-=price
      render()
      return null
    },
    consume(){
      if(--items[selected].count===0)items[selected]=null
      render()
    },
    get open(){return !pack.hidden},
    reset(){
      items.fill(null)
      const starter=['basic','daisy','bucket','loam','sunflower','compost','poppy','bottle']
      starter.forEach((type,i)=>items[i]={type,count:supplies[type]?6:null})
      coins=20
      selected=0
      render()
    },
    add(type){
      const i=items.indexOf(null)
      if(i<0)return false
      items[i]={type}
      render()
      return true
    },
    handle(e){
      if(e.code==='KeyI'||(e.code==='Escape'&&!pack.hidden)){
        e.preventDefault()
        if(!e.repeat){
          if(e.code==='Escape'&&!menu.hidden)menu.hidden=true
          else toggle()
        }
        return true
      }
      if(/^Digit[1-5]$/.test(e.code))select(Number(e.code.at(-1))-1)
      return !pack.hidden
    }
  }
}
