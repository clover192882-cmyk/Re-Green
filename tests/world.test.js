import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { mirrorCamera } from '../src/graphics/PlanarReflection.js'
import { createBounceSolver,dimensions } from '../src/graphics/BounceVolume.js'
import { mobileDefault } from '../src/config/mobile.js'

test('a reflected camera preserves the river plane and clips submerged objects',()=>{
  const camera=new T.PerspectiveCamera(52,16/9,.05,100)
  camera.position.set(0,3,8)
  camera.lookAt(0,0,0)
  const mirror=new T.PerspectiveCamera()
  assert(mirrorCamera(camera,mirror,0))
  assert.equal(mirror.position.y,-3)
  const onWater=new T.Vector3(1,0,-1)
  const projected=onWater.clone().project(mirror)
  const direct=onWater.clone().project(camera)
  assert(Math.abs(projected.x-direct.x)<1e-6)
  assert(Math.abs(projected.y+direct.y)<1e-6)
  assert(new T.Vector3(0,-1,0).project(mirror).z < -1)
  assert(new T.Vector3(0,1,0).project(mirror).z > -1)
})

test('lit terrain contributes colored light to neighboring empty space without a screen buffer',()=>{
  const [w,h]=dimensions
  const x=32,y=5,z=32,id=x+y*w+z*w*h
  const solve=createBounceSolver([{x,y,z,id,r:.25,g:.9,b:.1,nx:0,ny:1,nz:0}])
  const pixels=solve({diffuse:[0,0,0],lights:[{dir:{x:0,y:1,z:0},ground:[2,2,2]}]})
  const k=(id+w)*4
  assert(pixels[k+1]>pixels[k] && pixels[k]>pixels[k+2] && pixels[k+2]>0)
  assert.equal(solve({diffuse:[0,0,0],lights:[]})[k+1],0)
})

test('touch controls default to phones and tablets, desktop has keyboard controls',()=>{
  assert(mobileDefault({userAgent:'Android Mobile'}))
  assert(mobileDefault({platform:'MacIntel',maxTouchPoints:5}))
  assert.equal(mobileDefault({userAgent:'Windows NT 10',maxTouchPoints:0}),false)
})
