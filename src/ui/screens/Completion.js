import { controlIcon } from '../components/ControlIcons.js'

export function createCompletion(restart,lookAround,save){
  const dialog=document.createElement('dialog')
  dialog.id='completion'
  dialog.setAttribute('aria-labelledby','result')
  dialog.innerHTML=`
    <div class="sprout">${controlIcon('plant')}</div>
    <small>Medvil Village</small>
    <h2 id="result">The village now has become better</h2>
    <div class="choices">
      <button data-do="restart">Restart</button>
      <button data-do="lookAround" autofocus>Look around</button>
    </div>`
  document.body.append(dialog)
  function choose(action){
    dialog.close()
    action()
    save()
  }
  dialog.querySelector('[data-do=restart]').onclick=()=>choose(restart)
  dialog.querySelector('[data-do=lookAround]').onclick=()=>choose(lookAround)
  dialog.oncancel=e=>{
    e.preventDefault()
    choose(lookAround)
  }
  return dialog
}
