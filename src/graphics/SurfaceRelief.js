// One repeating RGBA tile per surface. RG stores the tangent normal, B height,
// and A the diffuse shading in crevices. All distances are in world metres.
import * as T from 'three'

const profiles={
  ground:{width:2.4,height:.042},
  stone:{width:2.4,height:.055},
  timber:{width:2.4,height:.032},
  plaster:{width:1.8,height:.016}
}

export function createRelief(kind,noise){
  const {width,height}=profiles[kind]
  const {data,width:n}=noise.image
  const heights=new Float32Array(n*n)
  const bytes=new Uint8Array(n*n*4)
  const edge=v=>Math.abs(v-Math.round(v))
  const sample=(x,y,channel)=>data[4*((y%n)*n+x%n)+channel]/255
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=y*n+x
    const coarse=sample(x,y,0)-.47,fine=sample(x,y,1)-.49
    let h=.56+coarse*.75+fine*.48
    let cavity=1
    if(kind==='stone'){
      // Slightly uneven, staggered pavers with bevelled edges.
      const row=y/n*8+coarse*.23
      const column=x/n*5+Math.floor(row)*.5+(sample(y,x,0)-.47)*.12
      const bevel=T.MathUtils.smoothstep(Math.min(edge(row),edge(column)*1.6),.015,.14)
      h=.12+bevel*.63+fine*.16+coarse*.25
      cavity=.48+.52*bevel
    }else if(kind==='timber'){
      const seam=T.MathUtils.smoothstep(edge(y/n*9+coarse*.045),.012,.085)
      const grain=sample(x,y*4,0)-.47
      h=.14+seam*.54+grain*.32+fine*.12
      cavity=.49+seam*.47+grain*.22
    }else if(kind==='plaster'){
      h=.55+coarse*.45+fine*.44
    }else{
      cavity=.84+.16*T.MathUtils.smoothstep(h,.3,.56)
    }
    heights[i]=T.MathUtils.clamp(h,0,1)
    bytes[4*i+3]=Math.round(255*Math.min(1,cavity))
  }
  // Wrap the central differences so filtering never reveals a tile boundary.
  const slope=height*n/(2*width)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=y*n+x
    const dx=(heights[y*n+(x+n-1)%n]-heights[y*n+(x+1)%n])*slope
    const dy=(heights[((y+n-1)%n)*n+x]-heights[((y+1)%n)*n+x])*slope
    const scale=127/Math.sqrt(1+dx*dx+dy*dy)
    bytes[4*i]=Math.round(128+dx*scale)
    bytes[4*i+1]=Math.round(128+dy*scale)
    bytes[4*i+2]=Math.round(255*heights[i])
  }
  const texture=new T.DataTexture(bytes,n,n)
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.generateMipmaps=true
  texture.minFilter=T.LinearMipmapLinearFilter
  texture.magFilter=T.LinearFilter
  texture.needsUpdate=true
  return {texture,width,height}
}
