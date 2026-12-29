import { graphicsPanel } from '../components/GraphicsPanel.js'

export function createSettings(){
  const settings=document.createElement('dialog')
  settings.id='settings'
  settings.setAttribute('aria-label','Settings')
  settings.innerHTML=`<div><h2>Settings</h2><button aria-label="Close settings">×</button></div>
    <nav><button>Graphics</button><button>Controls</button><button>Audio</button></nav>`
  document.body.append(settings)
  settings.querySelector('button').onclick=()=>settings.close()
  graphicsPanel(settings)
  const tabs=settings.querySelectorAll('nav button')
  for(const tab of tabs)tab.onclick=()=>{
    settings.querySelector('#graphics').hidden=tab!==tabs[0]
    for(const b of tabs)b.setAttribute('aria-pressed',b===tab)
  }
  tabs[0].click()
  return settings
}
