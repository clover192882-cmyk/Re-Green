export const seeds={
  daisy:{price:1,name:'Daisy',seconds:20,color:'#fff5df'},
  poppy:{price:2,name:'Poppy',seconds:32,color:'#ff644b'},
  sunflower:{price:3,name:'Sunflower',seconds:48,color:'#ffbf28'}
}

export function growthSeconds(seed,soil){
  return seeds[seed].seconds*soil.factor
}
