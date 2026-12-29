import { Vector3 } from 'three'

// Distances in km, coefficients in inverse km (linear RGB).
const R=6371, top=80, pi=Math.PI
const rayleigh=[.005802,.013558,.0331]
const ozone=[.00065,.001881,.000085]
const albedo=.18
const clamp=x=>Math.min(1,Math.max(0,x))
const sq=x=>x*x
const black=()=>[0,0,0]
const channels=[0,1,2]

// Local solar time, with east rotated into the view from the bridge.
export function orbit(hour,declination=0){
  const latitude=3*pi/180, angle=(hour-12)*pi/12
  const a=Math.sin(declination), b=Math.cos(declination)
  const east=-Math.sin(angle)*b
  const up=Math.sin(latitude)*a+Math.cos(latitude)*b*Math.cos(angle)
  const north=Math.cos(latitude)*a-Math.sin(latitude)*b*Math.cos(angle)
  return new Vector3(east,up,-north).applyAxisAngle(new Vector3(0,1,0),1.29)
}

function path(h,mu){
  const r=R+h, b=r*mu, ground=b*b-h*(2*R+h)
  if(b<0 && ground>=0)return {length:-b-Math.sqrt(ground),ground:true}
  return {length:Math.sqrt(b*b+(top-h)*(2*R+top+h))-b,ground:false}
}

function medium(h,haze){
  const air=Math.exp(-h/8), aerosol=Math.exp(-h/1.2)*haze
  const o3=Math.max(0,1-Math.abs(h-25)/15)
  const r=rayleigh.map(k=>air*k), m=.003996*aerosol
  return {r,m,ext:r.map((v,c)=>v+.00444*aerosol+ozone[c]*o3)}
}

function phase(mu){
  const g=.76
  return [3/(16*pi)*(1+mu*mu),(1-g*g)/(4*pi*Math.pow(1+g*g-2*g*mu,1.5))]
}

// Integrate extinction towards space. More samples near the surface and
// grazing angles keep the sunrise transition resolved without a color ramp.
const H=48, A=128
function transmittanceTable(haze){
  const table=[]
  for(let j=0;j<=H;j++){
    const h=top*sq(j/H), r=R+h
    const edge=-Math.sqrt(1-sq(R/r))
    for(let i=0;i<=A;i++){
      const mu=edge+(1-edge)*sq(i/A)+1e-8
      const span=path(h,mu).length, depth=black()
      for(let s=0;s<48;s++){
        const start=sq(s/48)*span,end=sq((s+1)/48)*span,d=(start+end)/2
        const y=Math.max(0,Math.sqrt(r*r+d*d+2*r*mu*d)-R)
        const {ext}=medium(y,haze)
        for(const c of channels)depth[c]+=ext[c]*(end-start)
      }
      table.push(depth.map(v=>Math.exp(-v)))
    }
  }
  return (h,mu)=>{
    const edge=-Math.sqrt(Math.max(0,1-sq(R/(R+h))))
    if(mu<edge)return black()
    const x=A*Math.sqrt(clamp((mu-edge)/(1-edge))),y=H*Math.sqrt(clamp(h/top))
    const i=Math.min(A-1,Math.floor(x)),j=Math.min(H-1,Math.floor(y))
    const k=j*(A+1)+i,l=k+A+1,u=x-i,v=y-j
    return channels.map(c=>(1-v)*((1-u)*table[k][c]+u*table[k+1][c])
      +v*((1-u)*table[l][c]+u*table[l+1][c]))
  }
}

// Integrate radiance along a spherical shell. Paths are reusable for all
// source azimuths. The source zenith changes along each curved-Earth path.
function trace(h,mu,haze,count){
  const {length,ground}=path(h,mu),steps=[],r=R+h,trans=[1,1,1]
  for(let i=0;i<count;i++){
    const start=length*sq(i/count),end=length*sq((i+1)/count),d=(start+end)/2
    const radius=Math.sqrt(r*r+2*r*d*mu+d*d)
    const y=Math.max(0,radius-R)
    const {r:air,m,ext}=medium(y,haze)
    const weight=ext.map((k,c)=>{
      const delta=trans[c]*(-Math.expm1(-k*(end-start)))
      trans[c]-=delta
      return delta/k
    })
    steps.push({y,air,m,weight,a:r/radius,b:d/radius})
  }
  return {steps,ground,trans}
}

const levels=24
function sampleField(values,h){
  const t=levels*Math.sqrt(clamp(h/top)),i=Math.min(levels-1,Math.floor(t))
  return channels.map(c=>values[i][c]+(t-i)*(values[i+1][c]-values[i][c]))
}

// Angular quadrature for the first scatter, then three more transport
// orders using the isotropic component of the preceding radiance field.
function diffuseField(light,haze,transmit){
  const dark=()=>Array.from({length:levels+1},black)
  const total=dark(),rays=[]
  const groundLight=transmit(0,light.y).map(v=>v*Math.max(0,light.y)*albedo/pi)
  for(let j=0;j<=levels;j++){
    const h=top*sq(j/levels),field=total[j]
    for(let i=0;i<12;i++){
      const mu=(i+.5)/6-1,ray=trace(h,mu,haze,20)
      rays.push({j,ray})
      for(let k=0;k<8;k++){
        const cosAngle=mu*light.y+Math.sqrt((1-mu*mu)*(1-light.y*light.y))*Math.cos((k+.5)*pi/8)
        const [pr,pm]=phase(cosAngle)
        for(const s of ray.steps){
          const t=transmit(s.y,s.a*light.y+s.b*cosAngle)
          for(const c of channels)field[c]+=s.weight[c]*t[c]*(s.air[c]*pr+s.m*pm)/96
        }
      }
      if(ray.ground)for(const c of channels)field[c]+=ray.trans[c]*groundLight[c]/12
    }
  }
  let previous=total
  for(let order=2;order<=3;order++){
    const next=dark()
    for(const {j,ray} of rays){
      for(const s of ray.steps){
        const mean=sampleField(previous,s.y)
        for(const c of channels)next[j][c]+=s.weight[c]*mean[c]*(s.air[c]+s.m)/12
      }
    }
    for(let j=0;j<=levels;j++)for(const c of channels)total[j][c]+=next[j][c]
    previous=next
  }
  return total
}

export const skyWidth=128,skyHeight=48
export function createAtmosphere(){
  let haze,transmit,views
  return function solve(hour,config){
    const strength=config.sky?config.haze*.01:0
    if(strength!==haze){
      haze=strength
      transmit=transmittanceTable(haze)
      views=Array.from({length:skyHeight},(_,j)=>{
        const mu=sq(j/(skyHeight-1))
        return {mu,ray:trace(0,mu,haze,40)}
      })
    }
    const lights=[
      {dir:orbit(hour),energy:config.sun*.126},
      // A nearly full moon rises during evening twilight.
      {dir:orbit(hour+11.8,.08),energy:config.moon*.008}
    ]
    const pixels=new Float32Array(skyWidth*skyHeight*4)
    const diffuse=black()
    for(const light of lights){
      const {dir,energy}=light
      const directAt=h=>transmit(h,dir.y).map(v=>v*energy)
      light.ground=directAt(0)
      light.cloud=directAt(2.5)
      if(energy===0 || dir.y<-.16)continue
      const field=config.multiple?diffuseField(dir,haze,transmit):null
      for(let j=0;j<skyHeight;j++){
        const {mu,ray}=views[j]
        const horizontal=Math.sqrt(1-mu*mu)
        const ambient=black()
        if(field)for(const s of ray.steps){
          const mean=sampleField(field,s.y)
          for(const c of channels)ambient[c]+=s.weight[c]*(s.air[c]+s.m)*mean[c]
        }
        for(let i=0;i<skyWidth;i++){
          const angle=(i+.5)*2*pi/skyWidth
          const cosine=mu*dir.y+horizontal*(Math.sin(angle)*dir.x-Math.cos(angle)*dir.z)
          const [pr,pm]=phase(cosine)
          const offset=4*(j*skyWidth+i)
          const radiance=ambient.slice()
          for(const s of ray.steps){
            const t=transmit(s.y,s.a*dir.y+s.b*cosine)
            for(const c of channels)radiance[c]+=s.weight[c]*t[c]*(s.air[c]*pr+s.m*pm)
          }
          for(const c of channels)pixels[offset+c]+=energy*radiance[c]
          pixels[offset+3]=1
        }
      }
    }
    // Irradiance is the cosine-weighted integral over the visible hemisphere.
    for(let j=1;j<skyHeight;j++){
      const dMu=views[j].mu-views[j-1].mu
      for(let i=0;i<skyWidth;i++){
        for(const c of channels){
          const k=4*(j*skyWidth+i)+c
          diffuse[c]+=pi*dMu*(views[j].mu*pixels[k]+views[j-1].mu*pixels[k-4*skyWidth])/skyWidth
        }
      }
    }
    return {lights,diffuse,pixels}
  }
}
