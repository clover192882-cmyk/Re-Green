import Dexie from 'dexie'
import { autosaveMs } from '../config/gameConfig.js'

const db=new Dexie('ReGreen')
db.version(1).stores({games:'id'})

export async function createSaveSystem(snapshot,restore,isPlaying,report){
  let lastSave,ready=false
  function autosave(){
    if(!ready || !isPlaying())return
    const data={id:1,...snapshot()}
    const signature=JSON.stringify(data)
    if(signature===lastSave)return
    lastSave=signature
    db.games.put(structuredClone(data)).then(()=>{
      report('')
    }).catch(()=>{
      lastSave=null
      report('Autosave failed. Check browser storage.')
    })
  }
  try{
    const data=await db.games.get(1)
    if(data)restore(data)
    ready=true
  }catch{report('Could not load local progress.')}
  setInterval(autosave,autosaveMs)
  for(const event of ['click','drop','keyup','pagehide'])window.addEventListener(event,autosave)
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)autosave()
  })
  return autosave
}
