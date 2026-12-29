import test from 'node:test'
import assert from 'node:assert/strict'
import { createAtmosphere, orbit, skyWidth } from '../src/world/Atmosphere.js'
import { defaults } from '../src/config/graphicsConfig.js'

const solve=createAtmosphere()

test('solar time starts fixed in the morning and repeats every day',()=>{
  assert.equal(defaults.cycle,false)
  assert.equal(defaults.hour,6.75)
  assert(orbit(defaults.hour).y>0 && orbit(defaults.hour).y<.25)
  assert(orbit(12).y>.99)
  assert(orbit(0).y<0)
  for(let h=0;h<24;h++){
    assert(orbit(h).distanceTo(orbit(h+24))<1e-12)
    assert(Math.abs(orbit(h).length()-1)<1e-12)
  }
})

test('low sun warms the horizon and terrain before any color grading',()=>{
  const morning=solve(defaults.hour,defaults)
  const noon=solve(12,defaults)
  const {dir,ground,cloud}=morning.lights[0]
  const east=4*Math.floor(skyWidth*Math.atan2(dir.x,-dir.z)/(2*Math.PI))
  assert(morning.pixels[east]>morning.pixels[east+1])
  assert(morning.pixels[east+1]>morning.pixels[east+2])
  assert(noon.pixels[east+2]>noon.pixels[east])
  assert(morning.pixels.at(-2)>morning.pixels.at(-4))
  assert(ground[0]/ground[2]>noon.lights[0].ground[0]/noon.lights[0].ground[2])
  assert(cloud.every((v,i)=>v>ground[i]))
  assert(morning.pixels.every(v=>Number.isFinite(v)&&v>=0))
  const single=solve(defaults.hour,{...defaults,multiple:false})
  assert(morning.diffuse.every((v,i)=>v>single.diffuse[i]))
})

test('sky radiance combines independent sources, including twilight and moonlight',()=>{
  const combined=solve(6,defaults)
  const solar=solve(6,{...defaults,moon:0})
  const lunar=solve(6,{...defaults,sun:0})
  assert(lunar.diffuse[1]>0 && solar.diffuse[1]>0)
  combined.diffuse.forEach((v,i)=>assert(Math.abs(v-solar.diffuse[i]-lunar.diffuse[i])<1e-6))
  for(const hour of [18.25,20,0]){
    const {lights,diffuse}=solve(hour,defaults)
    assert.deepEqual(lights[0].ground,[0,0,0])
    assert(lights[1].ground[1]>0 && diffuse[1]>0)
  }
  assert.deepEqual(solve(0,{...defaults,moon:0}).diffuse,[0,0,0])
})
