import { createAtmosphere } from './Atmosphere.js'
import { createBounceSolver } from '../graphics/BounceVolume.js'

const solve=createAtmosphere()
let bounce
self.onmessage=({data})=>{
  if(data.cells){
    bounce=createBounceSolver(data.cells)
    return
  }
  const result=solve(data.hour,data.config)
  const transfers=[result.pixels.buffer]
  if(data.config.indirect){
    result.bounce=bounce(result)
    transfers.push(result.bounce.buffer)
  }
  postMessage(result,transfers)
}
