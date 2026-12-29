import { seeds } from './plants.js'
import { soils } from './soils.js'

// Stable IDs are shared by the backpack, world pickups and Dexie saves.
export const items = {
  bucket:{name:'Water bucket',category:'Others',price:1,effect:'Waters one plant. Consumed on use.'},
  bottle:{name:'Plastic bottle',model:'water-bottle',recyclable:true},
  can:{name:'Metal can',model:'can',recyclable:true},
  bag:{name:'Rubbish bag',model:'rubbish-bag',recyclable:true}
}
for(const [id,soil] of Object.entries(soils)){
  items[id]={
    name:soil.name, category:'Soil', price:soil.price,
    detail:Math.round(100*soil.factor)+'% growth time',
    effect:soil.factor===1?'Grows plants at normal speed.':'Cuts growth time by '+Math.round(100*(1-soil.factor))+'%.'
  }
}
for(const [id,plant] of Object.entries(seeds)){
  items[id]={
    name:plant.name+' seed',category:'Seed',price:plant.price,
    detail:plant.seconds+'s base',effect:'Blooms in '+plant.seconds+' seconds on basic soil.'
  }
}

export const litterTypes=['bottle','can','bag']
