import { start } from './core/Game.js'
import './ui/styles/global.css'

start().catch(error=>{
  document.querySelector('output').textContent='Could not load game. See console.'
  console.error(error)
})
