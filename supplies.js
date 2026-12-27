export const soils={
  basic:{name:'Basic soil',factor:1,color:'#cf925c'},
  loam:{name:'Loamy soil',factor:.75,color:'#aa6340'},
  compost:{name:'Compost soil',factor:.5,color:'#704533'}
}
export const seeds={
  daisy:{name:'Daisy',seconds:20,color:'#fff5df'},
  poppy:{name:'Poppy',seconds:32,color:'#ff644b'},
  sunflower:{name:'Sunflower',seconds:48,color:'#ffbf28'}
}
export const supplies={
  bucket:['Water bucket','<path d="M10 22Q9 -8 36 11L39 22" fill="none" stroke="#dceeee" stroke-width="3"/><path fill="#79bce5" d="M5 18H43L37 42H11Z"/><ellipse cx="24" cy="18" rx="18" ry="5" fill="#158fc6" stroke="#c1f4ff" stroke-width="3"/>']
}
for(const [type,s] of Object.entries(soils)){
  supplies[type]=[s.name+' · '+Math.round(100*s.factor)+'% growth time',`<path d="M3 34L9 23L20 12L31 15L45 32L32 40L13 39Z" fill="${s.color}" stroke="#f2c58b" stroke-width="2"/><path stroke="#ffda97" stroke-width="3" d="M14 28h5m8-6h4m-6 10h4"/>`]
}
for(const [type,s] of Object.entries(seeds)){
  supplies[type]=[s.name+' seeds · '+s.seconds+'s base',`<rect x="8" y="4" width="32" height="40" rx="4" fill="#f6dfb3"/><path stroke="#659447" stroke-width="4" d="M9 10h30M24 23v15l8-7"/><circle cx="24" cy="22" r="10" fill="${s.color}"/><circle cx="24" cy="22" r="4" fill="#895533"/>`]
}

