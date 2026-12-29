import { interaction } from '../config/gameConfig.js'

export function createCleanup(items,player,inventory,hud){
  let score=0
  function update(){
    score=items.filter(item=>!item.visible).length
    hud.update(score,items.length)
  }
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
    get complete(){return score===items.length},
    collect(){
      const item=nearby()
      if(!item || !inventory.add(item.userData.type))return
      item.visible=false
      update()
    },
    snapshot(){return items.map(o=>o.visible)},
    restore(saved=[]){
      items.forEach((o,i)=>o.visible=saved[i] ?? true)
      update()
    }
  }
}
