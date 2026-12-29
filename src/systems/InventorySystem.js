import { inventoryConfig as config } from '../config/gameConfig.js'
import { items as definitions } from '../data/items.js'

export function createInventory(){
  const items=Array(config.hotbar + config.rows*config.columns).fill(null)
  let selected=0, coins=0
  const listeners=new Set()
  function changed(){
    for(const update of listeners)update()
  }
  function reset(){
    items.fill(null)
    config.starter.forEach((type,i)=>{
      items[i]={type,count:definitions[type].recyclable?null:config.stack}
    })
    coins=config.coins
    selected=0
    changed()
  }
  reset()
  return {
    items,reset,
    subscribe(update){listeners.add(update)},
    get held(){ return items[selected]?.type },
    get selected(){return selected},
    get coins(){return coins},
    select(index){selected=index},
    swap(from,to){
      const old=items[to]
      items[to]=items[from]
      items[from]=old
      selected=to
      changed()
    },
    quantity(type){return items.find(item=>item?.type===type)?.count || 0},
    buy(type){
      const price=definitions[type]?.price
      if(price===undefined)return 'Unavailable item'
      if(coins<price)return 'Not enough coins'
      const existing=items.find(item=>item?.type===type)
      if(existing)existing.count++
      else{
        const slot=items.indexOf(null)
        if(slot<0)return 'Backpack full'
        items[slot]={type,count:1}
      }
      coins-=price
      changed()
      return null
    },
    consume(){
      if(!items[selected]?.count)return false
      if(--items[selected].count===0)items[selected]=null
      changed()
      return true
    },
    add(type){
      const i=items.indexOf(null)
      if(i<0 || !definitions[type]?.recyclable)return false
      items[i]={type}
      changed()
      return true
    },
    recycle(i){
      if(!definitions[items[i]?.type]?.recyclable)return false
      coins+=config.recycleReward
      items[i]=null
      changed()
      return true
    },
    snapshot(){return {items,coins,selected}},
    restore(saved){
      items.splice(0,items.length,...saved.items)
      coins=saved.coins
      selected=saved.selected
      changed()
    }
  }
}
