const storageKey='regreen.mobileControls'

export function mobileDefault(device){
  return device.userAgentData?.mobile===true ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(device.userAgent) ||
    (device.platform==='MacIntel' && device.maxTouchPoints>1) ||
    (device.maxTouchPoints>0 && globalThis.matchMedia?.('(pointer: coarse) and (hover: none)').matches===true)
}

let enabled=typeof navigator!=='undefined' && mobileDefault(navigator)
try{
  if(typeof window!=='undefined'){
    const saved=localStorage.getItem(storageKey)
    if(saved!==null)enabled=saved==='true'
  }
}catch{}

export const mobile={
  get enabled(){return enabled},
  set enabled(value){
    enabled=value
    try{localStorage.setItem(storageKey,String(enabled))}catch{}
    document.body.classList.toggle('mobile',enabled)
  }
}
