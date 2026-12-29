import * as T from 'three'

// A metre per cell. The outer cells are an empty boundary for propagation.
export const dimensions=[96,24,96]
const [width,height,depth]=dimensions,layer=width*height,count=layer*depth
export const origin=[-48,-4,-48]

// Sample the surfaces of the static GLB once. Retain vertex paint so reflected
// daylight carries the colors of grass, stone, roofs and timber into shade.
export function surfaceGrid(map){
  const cells=new Map()
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3()
  const paint=new T.Color(),tmp=new T.Color()
  map.traverse(mesh=>{
    if(!mesh.isMesh || mesh.name.includes('Water'))return
    const {index,attributes:{position,color}}=mesh.geometry
    for(let i=0;i<index.count;i+=3){
      a.fromBufferAttribute(position,index.getX(i)).applyMatrix4(mesh.matrixWorld)
      b.fromBufferAttribute(position,index.getX(i+1)).applyMatrix4(mesh.matrixWorld)
      c.fromBufferAttribute(position,index.getX(i+2)).applyMatrix4(mesh.matrixWorld)
      if(Math.max(a.y,b.y,c.y)<-2)continue
      paint.copy(mesh.material.color)
      if(color){
        paint.setRGB(0,0,0)
        for(let j=0;j<3;j++)paint.add(tmp.fromBufferAttribute(color,index.getX(i+j)))
        paint.multiplyScalar(1/3).multiply(mesh.material.color)
      }
      const steps=Math.ceil(1.6*Math.max(a.distanceTo(b),a.distanceTo(c),b.distanceTo(c)))
      b.sub(a)
      c.sub(a)
      n.crossVectors(b,c).normalize()
      if(!steps || !n.lengthSq())continue
      for(let j=0;j<=steps;j++)for(let k=0;k<=steps-j;k++){
        const x=Math.floor(a.x+(b.x*j+c.x*k)/steps)-origin[0]
        const y=Math.floor(a.y+(b.y*j+c.y*k)/steps)-origin[1]
        const z=Math.floor(a.z+(b.z*j+c.z*k)/steps)-origin[2]
        if(x<1||x>=width-1||y<1||y>=height-1||z<1||z>=depth-1)continue
        const id=x+width*y+layer*z
        if(!cells.has(id))cells.set(id,{id,x,y,z,r:0,g:0,b:0,nx:0,ny:0,nz:0,samples:0})
        const cell=cells.get(id)
        cell.samples++
        cell.r+=paint.r;cell.g+=paint.g;cell.b+=paint.b
        cell.nx+=n.x;cell.ny+=n.y;cell.nz+=n.z
      }
    }
  })
  for(const v of cells.values()){
    v.r/=v.samples;v.g/=v.samples;v.b/=v.samples
    const norm=Math.hypot(v.nx,v.ny,v.nz)||1
    v.nx/=norm;v.ny/=norm;v.nz/=norm
  }
  return [...cells.values()]
}

export function createBounceSolver(cells){
  const solid=new Uint8Array(count)
  const offsets=[1,-1,width,-width,layer,-layer]
  for(const v of cells)solid[v.id]=1
  function visible(v,d){
    for(let t=1.4;t<96;t++){
      const x=v.x+Math.round(d.x*t),y=v.y+Math.round(d.y*t),z=v.z+Math.round(d.z*t)
      if(x<0||x>=width||y>=height||z<0||z>=depth)break
      if(solid[x+y*width+z*layer])return false
    }
    return true
  }
  // Only empty cells within five steps of a surface can receive reflected flux.
  const distance=solid.slice(),frontier=cells.map(c=>c.id),empty=[]
  for(let i=0;i<frontier.length;i++){
    const id=frontier[i]
    if(distance[id]>5)continue
    for(const offset of offsets){
      const j=id+offset
      if(distance[j] || j<layer || j>=count-layer || j%width===0 || j%width===width-1 ||
        j%layer<width || j%layer>=layer-width)continue
      distance[j]=distance[id]+1
      frontier.push(j)
      empty.push(j)
    }
  }
  const a=new Float32Array(count*3),b=new Float32Array(count*3)
  return ({lights,diffuse})=>{
    a.fill(0)
    for(const v of cells){
      const sky=(.5+.5*v.ny)*(visible(v,{x:0,y:1,z:0})?1:.2)
      let r=sky*diffuse[0],g=sky*diffuse[1],blue=sky*diffuse[2]
      for(const {dir,ground} of lights){
        const cosine=v.nx*dir.x+v.ny*dir.y+v.nz*dir.z
        if(dir.y<=0||cosine<=0||!visible(v,dir))continue
        r+=cosine*ground[0];g+=cosine*ground[1];blue+=cosine*ground[2]
      }
      const k=3*v.id
      a[k]=v.r*r;a[k+1]=v.g*g;a[k+2]=v.b*blue
    }
    b.set(a)
    let source=a,dest=b
    // Diffuse transport with fixed, occluding surface cells and energy loss.
    for(let step=0;step<5;step++){
      for(const id of empty){
        for(let k=3*id;k<3*id+3;k++){
          dest[k]=.15*(source[k-3]+source[k+3]+source[k-3*width]+source[k+3*width]
            +source[k-3*layer]+source[k+3*layer])
        }
      }
      const swap=source;source=dest;dest=swap
    }
    const pixels=new Uint8Array(count*4)
    for(const id of empty)for(let c=0;c<3;c++){
      pixels[id*4+c]=Math.min(255,Math.sqrt(source[id*3+c])*127.5)
    }
    return pixels
  }
}
