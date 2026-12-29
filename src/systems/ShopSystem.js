import { controls } from '../config/controlsConfig.js'
import { interaction } from '../config/gameConfig.js'
import { stalls } from '../data/spawnPoints.js'

export function createShop(ui,keys,player){
  return {
    get open(){return ui.open},
    get near(){
      return stalls.some(([x,z])=>Math.hypot(player.position.x-x,player.position.z-z)<interaction.shop)
    },
    handle(e,allowed){
      if(ui.open){
        if(e.code===controls.shop&&!e.repeat)ui.close()
        return true
      }
      if(!allowed || !this.near || e.code!==controls.shop || e.repeat)return false
      this.openNearby()
      return true
    },
    openNearby(){
      if(ui.open || !this.near)return
      keys.clear()
      if(document.pointerLockElement)document.exitPointerLock()
      ui.show()
    }
  }
}
