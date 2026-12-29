import { createCompletion } from './Completion.js'
import { createSettings } from './SettingsScreen.js'
import { controls } from '../../config/controlsConfig.js'

export function createMenus(keys,onPause,restart,lookAround){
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
  document.body.append(panel,pause)
  const settings=createSettings()
  const completion=createCompletion(restart,lookAround,onPause)
  const buttons=[...panel.querySelectorAll('button')]
  const status=panel.querySelector('[role=status]')
  let state
  function select(button){
    for(const b of buttons)b.classList.toggle('chosen',b===button)
  }
  function show(next){
    if(next==='pause')onPause()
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
  return {
    ready(){panel.inert=false},
    report(message){status.textContent=message},
    finish(){
      keys.clear()
      if(document.pointerLockElement)document.exitPointerLock()
      onPause()
      completion.showModal()
    },
    get active(){return state!=='game' || completion.open},
    handle(e){
      if(settings.open || completion.open)return true
      if(state==='game'){
        if(e.code!==controls.pause||e.repeat)return false
        show('pause')
        return true
      }
      if(e.code===controls.pause && state==='pause')show('game')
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
