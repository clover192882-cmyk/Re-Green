import * as T from 'three'
import { seeds, growthSeconds } from '../data/plants.js'
import { soils } from '../data/soils.js'

function part(parent,geometry,color,x,y,z){
  const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({color,flatShading:true}))
  mesh.position.set(x,y,z)
  mesh.castShadow=true
  parent.add(mesh)
  return mesh
}
function flower(plot){
  const group=new T.Group()
  plot.base.add(group)
  group.position.y=.09
  const height=seeds[plot.seed].seconds/32
  part(group,new T.CylinderGeometry(.024,.04,height,6),0x448340,0,height/2,0)
  for(const side of [-1,1]){
    const leaf=part(group,new T.OctahedronGeometry(.23),0x65b33c,side*.15,height*.43,0)
    leaf.scale.set(1,.35,.46)
    leaf.rotation.z=side*.5
  }
  const head=new T.Group()
  head.position.y=height
  group.add(head)
  head.rotation.x=plot.seed==='sunflower'?1:.42
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4
    const petal=part(head,new T.IcosahedronGeometry(.14),seeds[plot.seed].color,Math.cos(a)*.18,0,Math.sin(a)*.18)
    petal.scale.set(1,.4,.65)
    petal.rotation.y=-a
  }
  part(head,new T.DodecahedronGeometry(.115),plot.seed==='daisy'?0xffbd20:0x693722,0,.04,0)
  plot.head=head
  plot.plant=group
  head.visible=false
  group.scale.setScalar(.12)
}


export function createPlot(scene,soil,x,y,z){
  const base=part(scene,new T.CylinderGeometry(.49,.54,.12,12),soils[soil].color,x,y+.06,z)
  return {base,soil}
}

export function sow(plot,type){
  plot.seed=type
  plot.duration=growthSeconds(type,soils[plot.soil])
  plot.kernel=part(plot.base,new T.DodecahedronGeometry(.09),0xffde82,0,.095,0)
}

export function water(plot){
  plot.kernel.visible=false
  plot.base.material.color.multiplyScalar(.56)
  plot.elapsed=0
  flower(plot)
}

export function grow(plot,dt){
  if(!plot.plant || (dt>0 && plot.elapsed>=plot.duration))return
  plot.elapsed=Math.min(plot.duration,plot.elapsed+dt)
  const progress=plot.elapsed/plot.duration
  plot.plant.scale.setScalar(.12+.88*progress)
  plot.head.visible=progress>.65
  plot.head.scale.setScalar(Math.max(0,(progress-.65)/.35))
}
