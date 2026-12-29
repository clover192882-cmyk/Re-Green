import { items } from './items.js'

export const catalog = { Soil:[], Seed:[], Others:[] }
for(const [id,item] of Object.entries(items)){
  if(item.category)catalog[item.category].push({id,...item})
}
