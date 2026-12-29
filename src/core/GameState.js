export function gameState({garden,inventory,cleanup,player,view,keys,restoration}){
  return {
    reset(){
      keys.clear()
      inventory.reset()
      garden.reset()
      cleanup.restore()
      restoration.restore(garden.plots)
      player.reset()
      view.reset()
    },
    snapshot(){
      return {
        map:'medvil',inventory:inventory.snapshot(),plots:garden.snapshot(),
        restoration:restoration.snapshot(),lookAround:restoration.lookingAround,
        litter:cleanup.snapshot(),...player.snapshot(),...view.snapshot()
      }
    },
    restore(data){
      inventory.restore(data.inventory)
      cleanup.restore(data.litter)
      garden.restore(data.plots,data.map!=='medvil')
      restoration.restore(garden.plots,data.restoration)
      if(data.lookAround)restoration.lookAround()
      if(data.map==='medvil'){
        player.restore(data)
        view.restore(data)
      }
    }
  }
}
