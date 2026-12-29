import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { createRelief } from '../src/graphics/SurfaceRelief.js'

test('surface maps derive their normal direction from the same wrapped height used by parallax',()=>{
  const n=128
  const noise=new T.DataTexture(Uint8Array.from({length:n*n*4},(_,i)=>(i*37+Math.floor(i/127)*73)%256),n,n)
  for(const kind of ['stone','timber','ground','plaster']){
    const {texture}=createRelief(kind,noise)
    assert.equal(texture.wrapS,T.RepeatWrapping)
    assert.equal(texture.wrapT,T.RepeatWrapping)
    assert.equal(texture.generateMipmaps,true)
    assert.equal(texture.colorSpace,T.NoColorSpace)
    const pixels=texture.image.data
    const height=(x,y)=>pixels[4*(((y+n)%n)*n+((x+n)%n))+2]
    let slopes=0
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=4*(y*n+x)
      const u=pixels[i]-128,v=pixels[i+1]-128
      if(u||v)slopes++
      assert(u*(height(x+1,y)-height(x-1,y))<=0)
      assert(v*(height(x,y+1)-height(x,y-1))<=0)
      assert(u*u+v*v<=128*128)
    }
    assert(slopes>n*n/2,kind)
  }
})
