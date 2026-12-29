export const options=[
  ['perspective','View perspective','third'],
  ['bobbing','Camera bobbing',true],
  ['resolution','Resolution scale',100,50,100,5],
  ['shadows','Dynamic shadows',true],
  ['detail','Procedural texture strength',45,0,100,5],
  ['normalStrength','Normal map strength',65,0,100,5],
  ['parallax','Parallax depth',65,0,100,5],
  ['hour','Solar time',6.75,0,23.75,.25],
  ['cycle','Run day cycle',false],
  ['sun','Sunlight',100,0,160,5],
  ['moon','Moonlight',15,0,100,5],
  ['sky','Atmospheric scattering',true],
  ['haze','Aerosol density',100,0,200,5],
  ['multiple','Multiple scattering',true],
  ['fog','Height fog density',40,0,100,5],
  ['falloff','Fog height falloff',25,0,100,5],
  ['ao','Ambient occlusion',55,0,100,5],
  ['gi','Global illumination',50,0,100,5],
  ['samples','Lighting samples',12,4,24,4],
  ['clouds','Cloud coverage',18,0,100,1],
  ['cloudSteps','Cloud ray steps',48,24,80,8],
  ['wind','Cloud speed',20,0,100,5],
  ['reflections','Planar reflections',true],
  ['absorption','Water absorption',80,0,200,5],
  ['ripples','Water ripples',35,0,100,5],
  ['autoExposure','Auto exposure',true],
  ['bloom','Bloom',20,0,100,5],
  ['lensFlare','Lens flare',40,0,100,5],
  ['exposure','ACES Filmic exposure',100,50,150,5],
  ['grading','Color grading',true],
  ['warmth','Temperature',6,-50,50,1],
  ['tint','Tint',0,-50,50,1],
  ['gradeContrast','Contrast',106,50,150,1],
  ['gradeSaturation','Saturation',108,0,160,1]
]
export const defaults=Object.fromEntries(options.map(([key,,value])=>[key,value]))
export const config={...defaults}
try{
  const saved=typeof window==='undefined'?null:JSON.parse(localStorage.getItem('regreen.graphics'))
  for(const key of Object.keys(defaults))config[key]=saved?.[key] ?? defaults[key]
  // The previous 2D cloud threshold is not a coverage percentage.
  if(saved && !('cloudSteps' in saved))config.clouds=defaults.clouds
}catch{}

export function togglePerspective(){
  config.perspective=config.perspective==='first'?'third':'first'
  saveGraphics()
}

const listeners=new Set()
export function onGraphicsChange(fn){listeners.add(fn)}
export function saveGraphics(reset=false){
  for(const fn of listeners)fn()
  try{
    if(reset)localStorage.removeItem('regreen.graphics')
    else localStorage.setItem('regreen.graphics',JSON.stringify(config))
  }catch{}
}
