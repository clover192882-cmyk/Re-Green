import { togglePerspective } from '../config/graphicsConfig.js'
import { controls } from '../config/controlsConfig.js'

export function bindInput({keys,shop,backpack,menus,garden,cleanup,player,reset}){
  window.onkeydown=e=>{
    if(!shop.open && !backpack.open && menus.handle(e))return
    if(shop.handle(e,!garden.active && !backpack.open))return
    if(backpack.handle(e) || garden.handle(e))return
    keys.add(e.code)
    if(e.code===controls.jump)e.preventDefault()
    if(e.repeat)return
    if(e.code===controls.perspective)togglePerspective()
    if(e.code===controls.reset)reset()
    if(e.code===controls.jump)player.jump()
    if(!garden.active && e.code===controls.collect)cleanup.collect()
  }
  window.onkeyup=e=>keys.delete(e.code)
  window.onblur=()=>keys.clear()
}
