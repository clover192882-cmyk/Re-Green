import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { createRestoration } from '../src/systems/Restoration.js'
import { createVillageClutter } from '../src/world/VillageClutter.js'
import { createCameraController } from '../src/player/CameraController.js'
import { config } from '../src/config/graphicsConfig.js'
import { createCleanup } from '../src/systems/InteractionSystem.js'

function village(){
  const scene=new T.Scene()
  const clutter=createVillageClutter(scene,{floor:()=>0},()=>false)
  const heaps=()=>scene.children.reduce((sum,b)=>sum+b.count,0)
  const player={position:new T.Vector3()}
  const pickups=Array.from({length:40},()=>({position:new T.Vector3(),visible:true,userData:{type:'bag'}}))
  const bag={add:()=>true}
  const cleanup=createCleanup(pickups,player,bag,()=>goal.collect())
  const goal=createRestoration({update(){}},clutter,cleanup)
  goal.restore(new Map())
  return {goal,cleanup,clutter,heaps,bag}
}

test('each phase requires five new seeds and five successful pickups and removes one quarter of the mess',()=>{
  const {goal,cleanup,clutter,heaps,bag}=village()
  const initial=heaps()
  assert(initial>0)
  bag.add=()=>false
  cleanup.collect()
  assert.equal(goal.snapshot().collected,0)
  bag.add=()=>true
  for(let phase=0;phase<4;phase++){
    const [first,last]=phase%2?[cleanup.collect,goal.plant]:[goal.plant,cleanup.collect]
    for(let i=0;i<6;i++)first()
    for(let i=0;i<4;i++)last()
    assert.equal(goal.snapshot().planted,phase%2?4:5)
    assert.equal(goal.snapshot().collected,phase%2?5:4)
    assert.equal(clutter.greenery.value,phase/4)
    assert.equal(heaps(),initial*(4-phase)/4)
    assert(!goal.pending)
    last()
    const count=phase===3?5:0
    assert.deepEqual(goal.snapshot(),{completed:phase+1,planted:count,collected:count})
    assert.equal(heaps(),initial*(3-phase)/4)
    assert.equal(clutter.greenery.value,(phase+1)/4)
  }
  assert(goal.pending && cleanup.complete)
  goal.lookAround()
  goal.plant()
  assert(!goal.pending && goal.lookingAround)
  cleanup.restore()
  goal.restore(new Map())
  assert(!goal.pending && !goal.lookingAround)
  assert.equal(heaps(),initial)
  assert.equal(clutter.greenery.value,0)
})

test('old saves credit seeded plots and pickups, while new saves keep excess tasks in their phase',()=>{
  const {goal,cleanup}=village()
  const beds=new Map(Array.from({length:10},(_,i)=>[i,{base:{position:new T.Vector3()},seed:i<9?'daisy':null}]))
  cleanup.restore(Array(40).fill(false))
  goal.restore(beds)
  assert.deepEqual(goal.snapshot(),{completed:1,planted:4,collected:5})
  goal.plant()
  assert.equal(cleanup.snapshot().filter(Boolean).length,5)
  cleanup.collect()
  const saved=goal.snapshot()
  goal.plant()
  goal.restore(beds,saved)
  assert.deepEqual(goal.snapshot(),{completed:2,planted:0,collected:1})
})

test('both cameras follow jump height and bob only on actual movement',t=>{
  const original=globalThis.document
  const settings={...config}
  t.after(()=>{
    Object.assign(config,settings)
    if(original===undefined)delete globalThis.document
    else globalThis.document=original
  })
  globalThis.document=new EventTarget()
  const player={floor:0,position:new T.Vector3()}
  const camera=new T.PerspectiveCamera()
  const view=createCameraController(new EventTarget(),camera,player,{adjustCamera(){}},{active:false})
  for(const perspective of ['third','first']){
    config.perspective=perspective
    config.bobbing=true
    player.position.set(0,0,0)
    view.reset()
    view.update(.05)
    const start=camera.position.clone()
    player.position.y=.95
    view.update(.05)
    assert(Math.abs(camera.position.y-start.y-.95)<1e-6)
    player.position.y=0
    view.update(.05)
    assert(camera.position.distanceTo(start)<1e-6)
    player.position.x=.2
    view.update(.05)
    assert(Math.abs(camera.position.y-start.y)>.001)
    for(let i=0;i<20;i++)view.update(.05)
    assert(Math.abs(camera.position.y-start.y)<1e-6)
    config.bobbing=false
    player.position.x=.4
    view.update(.05)
    assert(Math.abs(camera.position.y-start.y)<1e-6)
  }
})
