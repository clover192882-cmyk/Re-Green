import { catalog } from '../../data/shopCatalog.js'
import { icons } from './ItemIcons.js'

export function createShopUI(inventory){
  const windowEl=document.createElement('dialog')
  windowEl.id='shop'
  windowEl.setAttribute('aria-label','Shop')
  windowEl.innerHTML=`
    <div class="shopTop"><strong id="balance"></strong><button aria-label="Close shop">×</button></div>
    <h2>Garden Shop</h2><nav></nav><div id="products"></div><div id="receipt" role="status"></div>`
  document.body.append(windowEl)
  const get=s=>windowEl.querySelector(s)
  get('.shopTop button').onclick=()=>windowEl.close()
  function balance(){
    get('#balance').textContent=inventory.coins+(inventory.coins===1?' coin':' coins')
  }
  function display(category){
    get('#receipt').textContent=''
    for(const b of get('nav').children)b.setAttribute('aria-pressed',b.textContent===category)
    get('#products').replaceChildren()
    for(const {id:type,name,effect,price} of catalog[category]){
      const row=document.createElement('div')
      row.className='product'
      row.innerHTML=`<svg viewBox="0 0 48 48">${icons[type]}</svg>
        <div><strong>${name}</strong><p>${effect}</p></div>
        <span>${price} ${price===1?'coin':'coins'}</span><button>Buy</button>`
      const buy=row.querySelector('button')
      buy.onclick=()=>{
        const error=inventory.buy(type)
        balance()
        get('#receipt').textContent=error || 'Purchased '+name+' \u00b7 '+inventory.quantity(type)+' owned'
      }
      get('#products').append(row)
    }
  }
  for(const category of Object.keys(catalog)){
    const button=document.createElement('button')
    button.textContent=category
    button.onclick=()=>display(category)
    get('nav').append(button)
  }
  return {
    get open(){return windowEl.open},
    close(){windowEl.close()},
    show(){
      balance()
      display('Soil')
      windowEl.showModal()
    }
  }
}
