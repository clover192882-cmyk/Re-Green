import { Vector2 } from 'three'
import { mobile } from '../../config/mobile.js'
import { setControlIcon } from './ControlIcons.js'
import { config,togglePerspective,onGraphicsChange } from '../../config/graphicsConfig.js'

export function createTouchControls({canvas,view,player,shop,cleanup,garden,reset,paused}){
  document.body.classList.toggle('mobile',mobile.enabled)
  const pad=document.createElement('div')
  pad.id='touchPad'
  pad.innerHTML=`
    <div id="stick" aria-label="Move"><i></i></div>
    <button id="touchView"></button>
    <button id="touchJump"></button>
    <button id="touchSprint" aria-pressed="false"></button>
    <div id="touchActions">
      <button id="touchCollect" hidden>Pick up</button>
      <button id="touchShop" hidden>Shop</button>
      <button id="touchReplay" hidden>Play again</button>
    </div>`
  document.body.append(pad)
  const get=id=>pad.querySelector('#'+id)
  const stick=get('stick'),knob=stick.firstElementChild,axis=new Vector2()
  const sprint=get('touchSprint'),jump=get('touchJump')
  setControlIcon(jump,'jump','Jump')
  setControlIcon(sprint,'sprint','Toggle sprint')
  function syncView(){
    const first=config.perspective==='first'
    setControlIcon(get('touchView'),first?'third':'first',first?'Switch to third person':'Switch to first person')
  }
  onGraphicsChange(syncView)
  syncView()
  let sprinting=false
  function setSprint(on){
    if(on===sprinting)return
    sprinting=on
    sprint.setAttribute('aria-pressed',String(on))
  }
  let moveId=null,lookId=null,x,y
  function release(){
    axis.set(0,0)
    knob.style.transform=''
    moveId=null
  }
  function move(e){
    if(e.pointerId!==moveId)return
    const box=stick.getBoundingClientRect(),radius=box.width*.32
    axis.set(e.clientX-box.left-box.width/2,e.clientY-box.top-box.height/2)
      .divideScalar(radius).clampLength(0,1)
    if(axis.length()<.1)axis.set(0,0)
    knob.style.transform='translate('+axis.x*radius+'px,'+axis.y*radius+'px)'
  }
  stick.onpointerdown=e=>{
    if(moveId!==null || paused())return
    moveId=e.pointerId
    stick.setPointerCapture(moveId)
    move(e)
  }
  stick.onpointermove=move
  stick.onlostpointercapture=stick.onpointercancel=stick.onpointerup=e=>{
    if(moveId===e.pointerId)release()
  }
  canvas.addEventListener('pointerdown',e=>{
    if(!mobile.enabled || lookId!==null || paused() || garden.active)return
    lookId=e.pointerId
    x=e.clientX
    y=e.clientY
    canvas.setPointerCapture(lookId)
  })
  canvas.addEventListener('pointermove',e=>{
    if(e.pointerId!==lookId || paused() || !mobile.enabled || garden.active)return
    view.look((e.clientX-x)*1.5,(e.clientY-y)*1.5)
    x=e.clientX
    y=e.clientY
  })
  canvas.addEventListener('lostpointercapture',e=>{if(e.pointerId===lookId)lookId=null})
  function cancel(){
    lookId=null
    setSprint(false)
    release()
  }
  window.addEventListener('blur',cancel)
  document.addEventListener('visibilitychange',cancel)
  // A second finger can act while the joystick owns the primary pointer.
  function onPress(button,action){
    button.onpointerdown=e=>{
      if(e.button===0 && !paused())action()
    }
    button.onclick=e=>{
      if(e.detail===0 && !paused())action()
    }
  }
  onPress(jump,()=>player.jump())
  onPress(sprint,()=>setSprint(!sprinting))
  get('touchView').onclick=togglePerspective
  get('touchCollect').onclick=()=>cleanup.collect()
  get('touchShop').onclick=()=>shop.openNearby()
  get('touchReplay').onclick=()=>{cancel();reset()}
  return {axis,cancel,get sprinting(){return sprinting},update(){
    if(!mobile.enabled)return
    get('touchCollect').hidden=garden.active || !cleanup.nearby()
    get('touchShop').hidden=garden.active || !shop.near
    get('touchReplay').hidden=garden.active || !cleanup.complete
  }}
}
