import { graphicsPanel } from './graphics.js'
import Dexie from 'dexie'
import './menu.css'

const db=new Dexie('ReGreen')
db.version(1).stores({games:'id'})

export async function createMenus(keys,snapshot,restore){
  const panel=document.createElement('div')
  panel.id='gameMenu'
  panel.innerHTML=`
    <div class="menuContent">
      <h1></h1>
      <nav aria-label="Game menu">
        <button data-do="play">Play</button>
        <button data-do="resume">Resume</button>
        <button data-do="settings">Settings</button>
        <button data-do="home">Back to Home Screen</button>
      </nav>
      <div role="status"></div>
    </div>`
  const pause=document.createElement('button')
  pause.id='pause'
  pause.title='Pause (Esc)'
  pause.setAttribute('aria-label','Pause')
  pause.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><rect x="4" y="2" width="4" height="16" rx="1"/><rect x="12" y="2" width="4" height="16" rx="1"/></svg>'
  const settings=document.createElement('dialog')
  settings.id='settings'
  settings.setAttribute('aria-label','Settings')
  settings.innerHTML=`<div><h2>Settings</h2><button aria-label="Close settings">×</button></div>
    <nav><button>Graphics</button><button>Controls</button><button>Audio</button></nav>`
  document.body.append(panel,pause,settings)
  settings.querySelector('button').onclick=()=>settings.close()
  graphicsPanel(settings)
  const tabs=settings.querySelectorAll('nav button')
  for(const tab of tabs)tab.onclick=()=>{
    settings.querySelector('#graphics').hidden=tab!==tabs[0]
    for(const b of tabs)b.setAttribute('aria-pressed',b===tab)
  }
  tabs[0].click()
  const buttons=[...panel.querySelectorAll('button')]
  const status=panel.querySelector('[role=status]')
  let state,lastSave,ready=false
  function autosave(){
    if(!ready || state!=='game')return
    const data={id:1,...snapshot()}
    const signature=JSON.stringify(data)
    if(signature===lastSave)return
    lastSave=signature
    db.games.put(structuredClone(data)).then(()=>{
      status.textContent=''
    }).catch(()=>{
      lastSave=null
      status.textContent='Autosave failed. Check browser storage.'
    })
  }
  function select(button){
    for(const b of buttons)b.classList.toggle('chosen',b===button)
  }
  function show(next){
    if(next==='pause')autosave()
    state=next
    panel.dataset.screen=next
    keys.clear()
    document.activeElement?.blur()
    if(document.pointerLockElement)document.exitPointerLock()
    document.body.classList.toggle('inMenu',next!=='game')
    panel.hidden=next==='game'
    pause.hidden=!panel.hidden
    panel.querySelector('h1').textContent=next==='pause'?'Paused':'Re:Green'
    for(const b of buttons){
      const name=b.dataset.do
      b.hidden=next==='pause'?name==='play':['resume','home'].includes(name)
    }
    select(buttons.find(b=>!b.hidden))
  }
  pause.onclick=()=>show('pause')
  for(const b of buttons){
    b.onpointerenter=b.onfocus=()=>select(b)
    b.onclick=()=>{
      switch(b.dataset.do){
        case 'settings':settings.showModal();break
        case 'play':
        case 'resume':show('game');break
        case 'home':show('home');break
      }
    }
  }
  show('home')
  panel.inert=true
  try{
    const data=await db.games.get(1)
    if(data)restore(data)
    ready=true
  }catch{status.textContent='Could not load local progress.'}
  panel.inert=false
  setInterval(autosave,3000)
  for(const event of ['click','drop','keyup','pagehide'])window.addEventListener(event,autosave)
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)autosave()
  })
  return {
    get active(){return state!=='game'},
    handle(e){
      if(settings.open)return true
      if(state==='game'){
        if(e.code!=='Escape'||e.repeat)return false
        show('pause')
        return true
      }
      if(e.code==='Escape' && state==='pause')show('game')
      const visible=buttons.filter(b=>!b.hidden)
      const index=visible.findIndex(b=>b.classList.contains('chosen'))
      if(['ArrowUp','ArrowDown','Enter','Space'].includes(e.code)){
        e.preventDefault()
        if(e.code==='Enter'||e.code==='Space'){
          if(!e.repeat)visible[index]?.click()
        }else visible[(index+(e.code==='ArrowDown'?1:-1)+visible.length)%visible.length].focus()
      }
      return true
    }
  }
}
