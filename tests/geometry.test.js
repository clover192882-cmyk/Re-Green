import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { readFile } from 'node:fs/promises'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { createPickupBatches,pickupGeometry,distantGeometry } from '../src/graphics/PickupBatches.js'
import { partition } from '../src/graphics/Visibility.js'

test('each distant litter mesh keeps vertex colors and uses fewer triangles',async()=>{
  for(const model of ['can','water-bottle','rubbish-bag']){
    const bytes=await readFile(new URL('../public/assets/models/props/'+model+'.glb',import.meta.url))
    const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
    const near=pickupGeometry(scene),far=distantGeometry(near)
    const count=far.attributes.position.count
    assert(count>0 && count<near.attributes.position.count/2)
    assert.equal(far.attributes.color.count,count)
    assert(far.attributes.normal.array.every(Number.isFinite))
    near.computeBoundingBox()
    assert(Math.abs(near.boundingBox.min.y-.03)<1e-5)
  }
})

test('changing visible instances preserves offscreen shadows and pickup IDs',()=>{
  const scene=new T.Scene(),camera=new T.PerspectiveCamera()
  const model=new T.Mesh(new T.BoxGeometry(),new T.MeshLambertMaterial())
  const items=[-4,3,-19].map(z=>({model:0,position:new T.Vector3(0,0,z),visible:true}))
  const apply=createPickupBatches(scene,[model],items)
  const frustum=new T.Frustum().setFromProjectionMatrix(camera.projectionMatrix)
  const [near,far,rings]=scene.children
  apply(camera,frustum)
  assert.deepEqual([near.count,far.count,rings.count],[1,1,2])
  near.onBeforeShadow()
  assert.equal(near.count,2)
  near.onAfterShadow()
  assert.equal(near.count,1)
  items[0].visible=false
  apply(camera,frustum)
  assert.deepEqual([near.count,far.count,rings.count],[0,1,1])
  items[0].visible=true
  camera.position.z=-18
  camera.updateMatrixWorld()
  frustum.setFromProjectionMatrix(camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse))
  apply(camera,frustum)
  assert.deepEqual([near.count,far.count,rings.count],[1,0,1])
  const m=new T.Matrix4()
  near.getMatrixAt(0,m)
  assert.equal(m.elements[14],-19)
})

test('terrain culling retains all indices for shadows and picking',()=>{
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute([
    20,0,-4,21,0,-4,20,1,-4, 0,0,-4,1,0,-4,0,1,-4
  ],3))
  geometry.setIndex([0,1,2,3,4,5])
  const mesh=new T.Mesh(geometry)
  const update=partition(mesh)
  const frustum=new T.Frustum().setFromProjectionMatrix(new T.PerspectiveCamera().projectionMatrix)
  update(frustum)
  const version=geometry.index.version
  update(frustum)
  assert.equal(geometry.index.version,version)
  mesh.onBeforeRender(null,null,new T.PerspectiveCamera())
  assert.equal(geometry.drawRange.count,3)
  assert.deepEqual([...geometry.index.array],[3,4,5,0,1,2])
  mesh.onAfterRender()
  assert.equal(geometry.drawRange.count,6)
  const ray=new T.Raycaster(new T.Vector3(20.2,.2,0),new T.Vector3(0,0,-1))
  assert.equal(ray.intersectObject(mesh).length,1)
})
