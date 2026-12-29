import test from 'node:test'
import assert from 'node:assert/strict'
import { createInventory } from '../src/systems/InventorySystem.js'
import { catalog } from '../src/data/shopCatalog.js'
import { items } from '../src/data/items.js'
import { seeds, growthSeconds } from '../src/data/plants.js'
import { soils } from '../src/data/soils.js'
import { createCleanup } from '../src/systems/InteractionSystem.js'
import { Vector3 } from 'three'

test('original inventory slots, coins, selection and quantities survive a round trip',()=>{
  const bag=createInventory()
  assert.equal(bag.items.length,105)
  bag.swap(0,6)
  bag.select(2)
  bag.consume()
  const saved=structuredClone(bag.snapshot())
  bag.reset()
  bag.restore(saved)
  assert.deepEqual(bag.snapshot(),saved)
  assert.equal(bag.held,'bucket')
  assert.equal(bag.quantity('bucket'),5)
})

test('the shop uses the item prices and stacks purchases',()=>{
  const bag=createInventory()
  assert.deepEqual(catalog.Others.map(i=>i.id),['bucket'])
  for(const product of Object.values(catalog).flat()){
    const before=bag.coins
    assert.equal(bag.buy(product.id),null)
    assert.equal(bag.coins,before-items[product.id].price)
    assert.equal(bag.quantity(product.id),7)
  }
  assert.equal(bag.buy('compost'),'Not enough coins')
  assert.equal(bag.quantity('compost'),7)
})

test('a used-up stack clears the slot and cannot be consumed again',()=>{
  const bag=createInventory()
  bag.select(2)
  for(let i=0;i<6;i++)assert.equal(bag.consume(),true)
  assert.equal(bag.consume(),false)
  assert.equal(bag.held,undefined)
  assert.equal(bag.buy('bucket'),null)
  assert.equal(bag.quantity('bucket'),1)
})

test('recycling only pays once and rejects planting supplies',()=>{
  const bag=createInventory()
  assert.equal(bag.recycle(0),false)
  assert.equal(bag.recycle(7),true)
  assert.equal(bag.recycle(7),false)
  assert.equal(bag.coins,21)
})

test('all nine growth durations match the original game',()=>{
  assert.deepEqual(Object.keys(seeds).map(seed=>Object.values(soils).map(soil=>growthSeconds(seed,soil))),
    [[20,15,10],[32,24,16],[48,36,24]])
})

test('a full inventory leaves trash collectible until space is made',()=>{
  const bag=createInventory()
  while(bag.add('bag')){}
  const pickup={userData:{type:'can'},visible:true,position:new Vector3()}
  const cleanup=createCleanup([pickup],{position:new Vector3()},bag,{update(){}})
  cleanup.collect()
  assert.equal(pickup.visible,true)
  bag.recycle(7)
  cleanup.collect()
  assert.equal(cleanup.complete,true)
  assert.equal(bag.items[7].type,'can')
  assert.deepEqual(cleanup.snapshot(),[false])
})
