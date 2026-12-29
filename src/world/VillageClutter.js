import { restorationConfig } from '../config/gameConfig.js'
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { litterSpots,paths,stalls } from '../data/spawnPoints.js'

// Each heap is a single vertex-painted mesh, shared across the village.
function heap(kind,random){
  const parts=[]
  function add(shape,color,x,y,z,rx=0,ry=0,rz=0){
    const g=shape.index?shape.toNonIndexed():shape
    g.deleteAttribute('uv')
    g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)))
    g.translate(x,y,z)
    const paint=new T.Color(color)
    const colors=new Float32Array(g.attributes.position.count*3)
    for(let i=0;i<colors.length;i+=3)paint.toArray(colors,i)
    g.setAttribute('color',new T.BufferAttribute(colors,3))
    parts.push(g)
  }
  function board(x,y,z,tilt,turn,color){
    add(new T.BoxGeometry(1.16,.085,.24),color,x,y,z,.03,turn,tilt)
  }
  function tyre(x,y,z,angle){
    add(new T.TorusGeometry(.34,.115,5,10),0x312d30,x,y,z,angle,.12,.12)
  }
  if(kind===0){
    // A rusted drum with reinforcing bands and a broken pallet.
    add(new T.CylinderGeometry(.325,.34,.89,10),0xa14d2d,-.18,.44,0,.1,0,.14)
    for(const level of [-.34,.22,.445]){
      add(new T.CylinderGeometry(.34,.34,.046,10),0x4b4240,-.18-level*.14,.44+level,level*.1,.1,0,.14)
    }
    board(.34,.23,.34,-.34,.15,0xbb854a)
    board(.41,.11,.54,-.12,-.5,0x754d33)
  }else if(kind===1){
    tyre(-.2,.13,.06,Math.PI/2)
    tyre(-.14,.38,.12,Math.PI/2+.1)
    tyre(.44,.40,-.04,.38)
    board(-.26,.23,-.39,.32,.13,0x92684b)
  }else{
    // Splintered planks, a dented metal sheet and rubble.
    for(let i=0;i<4;i++){
      add(new T.DodecahedronGeometry(.23+random()*.12),i%2?0x827269:0x594c44,
        random()-.5,.14,random()-.5,random(),random())
    }
    add(new T.BoxGeometry(.81,.05,.68),0x647472,.14,.39,.16,-.24,-.42,-.32)
    board(-.17,.38,.27,.39,.74,0xae7946)
    board(-.25,.23,-.41,-.33,.1,0x80432a)
  }
  // Loose wrapping, dry weeds and broken brick fragments.
  for(let i=0;i<9;i++){
    const a=i*2.4,r=.55+random()*.7
    const x=Math.cos(a)*r,z=Math.sin(a)*r
    if(i%3===0){
      for(let j=-1;j<=1;j++){
        add(new T.ConeGeometry(.063,.32+random()*.34,3),0x9c733e,x+j*.08,.14,z,.18,a,-j*.52)
      }
    }else{
      const brick=i%2===0
      add(new T.BoxGeometry(.22,brick?.14:.016,.16),brick?0x944f39:0xe0cb99,x,brick?.07:.036,z,.09,a,.075)
    }
  }
  return mergeGeometries(parts)
}

export function createVillageClutter(scene,village,blocked){
  let seed=871
  const random=()=> (seed=seed*16807%2147483647)/2147483647
  const greenery={value:0},sites=[]
  const reserved=[...litterSpots,...paths,...stalls,[0,6]]
  function place(x,z){
    if(reserved.some(([a,b])=>Math.hypot(a-x,b-z)<1.55))return
    if(sites.some(s=>Math.hypot(s.x-x,s.z-z)<2.7))return
    const y=village.floor(x,z)
    if(y===null || blocked(x,z))return
    const transform=new T.Object3D()
    transform.position.set(x,y,z)
    transform.rotation.y=random()*Math.PI*2
    transform.scale.setScalar(.78+random()*.48)
    transform.updateMatrix()
    const i=sites.length
    const threshold=(i%restorationConfig.phases+1)/restorationConfig.phases
    sites.push({x,z,matrix:transform.matrix,kind:i%3,threshold})
  }
  // Leave the market entrance and the bridge passable.
  for(const [x,z] of [[-1.6,3.4],[3.5,3.5],[.28,.4],[-4.5,-.6],[6,-2.6],[-6,5.7],[8,4.5],[-9,-2]])place(x,z)
  for(let i=0;i<460 && sites.length<72;i++)place(random()*63-31.5,random()*63-31.5)
  const material=new T.MeshLambertMaterial({vertexColors:true,flatShading:true})
  const batches=[0,1,2].map(kind=>{
    const batch=new T.InstancedMesh(heap(kind,random),material,sites.length)
    batch.castShadow=batch.receiveShadow=true
    scene.add(batch)
    return batch
  })
  return {greenery,update(progress,beds){
    greenery.value=progress
    for(const b of batches)b.count=0
    for(const {x,z,threshold,kind,matrix} of sites){
      if(progress>=threshold || beds.some(p=>Math.hypot(x-p.x,z-p.z)<1.65))continue
      const batch=batches[kind]
      batch.setMatrixAt(batch.count++,matrix)
    }
    for(const b of batches){
      b.visible=b.count>0
      b.instanceMatrix.needsUpdate=true
      if(b.visible)b.computeBoundingSphere()
    }
  }}
}
