import { interaction } from '../config/gameConfig.js'

export function createCleanup(items,player,inventory,onCollect=()=>{}){
  function nearby(){
    let best=null,d=interaction.pickup
    for(const item of items){
      const dist=item.position.distanceTo(player.position)
      if(item.visible && dist<d){best=item;d=dist}
    }
    return best
  }
  return {
    nearby,
    get complete(){return items.every(item=>!item.visible)},
    ensureAvailable(required){
      // Extra pickups in previous phases may have exhausted the map.
      let missing=required-items.filter(item=>item.visible).length
      for(const item of items){
        if(missing<=0)break
        if(!item.visible){
          item.visible=true
          missing--
        }
      }
    },
    clearRemaining(){for(const item of items)item.visible=false},
    collect(){
      const item=nearby()
      if(!item || !inventory.add(item.userData.type))return
      item.visible=false
      onCollect()
    },
    snapshot(){return items.map(o=>o.visible)},
    restore(saved=[]){
      items.forEach((o,i)=>o.visible=saved[i] ?? true)
    }
  }
}
