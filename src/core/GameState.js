// Preserve the original Dexie record shape across module changes.
export function gameState({garden,inventory,cleanup,player,view,keys}){
  return {
    reset(){
      keys.clear()
      inventory.reset()
      garden.reset()
      cleanup.restore()
      player.reset()
      view.reset()
    },
    snapshot(){
      return {
        map:'medvil',inventory:inventory.snapshot(),plots:garden.snapshot(),
        litter:cleanup.snapshot(),...player.snapshot(),...view.snapshot()
      }
    },
    restore(data){
      inventory.restore(data.inventory)
      garden.restore(data.plots,data.map!=='medvil')
      cleanup.restore(data.litter)
      if(data.map==='medvil'){
        player.restore(data)
        view.restore(data)
      }
    }
  }
}
