import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { useDiffuseMaterials } from '../src/core/AssetLoader.js'
import { createPlot, sow, water } from '../src/entities/Plant.js'

test('imported models use diffuse shading and retain shared colors and transparency',()=>{
  const scene=new T.Scene()
  const source=new T.MeshPhysicalMaterial({
    color:0x228844, vertexColors:true, side:T.DoubleSide, transparent:true, opacity:0.6
  })
  const unlit=new T.MeshBasicMaterial()
  const a=new T.Mesh(new T.BoxGeometry(),source)
  const b=new T.Mesh(a.geometry,[source,unlit])
  scene.add(a,b)
  useDiffuseMaterials(scene)
  assert.ok(a.material.isMeshLambertMaterial)
  assert.equal(b.material[0],a.material)
  assert.equal(b.material[1],unlit)
  assert.ok(a.material.color.equals(source.color))
  assert.equal(a.material.vertexColors,true)
  assert.equal(a.material.side,T.DoubleSide)
  assert.equal(a.material.transparent,true)
  assert.equal(a.material.opacity,0.6)
})

test('planted flowers and soil use diffuse shading',()=>{
  const scene=new T.Scene()
  const plot=createPlot(scene,'basic',0,0,0)
  sow(plot,'daisy')
  water(plot)
  scene.traverse(node=>{
    if(node.isMesh)assert.ok(node.material.isMeshLambertMaterial)
  })
})
