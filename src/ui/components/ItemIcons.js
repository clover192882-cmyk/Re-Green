import { seeds } from '../../data/plants.js'
import { soils } from '../../data/soils.js'

export const icons={
  bottle:'<rect x="18" y="3" width="12" height="6" rx="2" fill="#67eec5"/><path fill="#b5ecff" d="M19 10h10v4l6 6v21q0 4-5 4H18q-5 0-5-4V20l6-6z"/><path fill="#439cca" d="M13 24h22v12H13z"/>',
  can:'<rect x="10" y="6" width="28" height="36" rx="5" fill="#e6ebda"/><path fill="#ed794e" d="M10 13h28v23H10z"/><circle cx="24" cy="24" r="7" fill="#ffdf8e"/>',
  bag:'<path fill="#99a6be" d="M15 5h18l-5 10Q55 43 30 44H18Q-7 43 20 15z"/><path stroke="#f8d986" stroke-width="4" d="M16 15h16"/><path stroke="#d2deef" stroke-width="4" fill="none" d="M19 23q-7 8-5 13"/>',
  bucket:'<path d="M10 22Q9 -8 36 11L39 22" fill="none" stroke="#dceeee" stroke-width="3"/><path fill="#79bce5" d="M5 18H43L37 42H11Z"/><ellipse cx="24" cy="18" rx="18" ry="5" fill="#158fc6" stroke="#c1f4ff" stroke-width="3"/>',
}
for(const [type,s] of Object.entries(soils)){
  icons[type]=`<path d="M3 34L9 23L20 12L31 15L45 32L32 40L13 39Z" fill="${s.color}" stroke="#f2c58b" stroke-width="2"/><path stroke="#ffda97" stroke-width="3" d="M14 28h5m8-6h4m-6 10h4"/>`
}
for(const [type,s] of Object.entries(seeds)){
  icons[type]=`<rect x="8" y="4" width="32" height="40" rx="4" fill="#f6dfb3"/><path stroke="#659447" stroke-width="4" d="M9 10h30M24 23v15l8-7"/><circle cx="24" cy="22" r="10" fill="${s.color}"/><circle cx="24" cy="22" r="4" fill="#895533"/>`
}
