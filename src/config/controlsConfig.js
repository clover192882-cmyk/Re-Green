export const controls = {
  forward: 'KeyW', back: 'KeyS', left: 'KeyA', right: 'KeyD',
  jump: 'Space', sprint: 'ShiftLeft', sprintRight: 'ShiftRight', reset: 'KeyR', collect: 'KeyC', shop: 'KeyB',
  inventory: 'KeyI', mode: 'Tab', soil: 'KeyP', plant: 'KeyE', water: 'KeyE',
  pause: 'Escape', perspective: 'KeyV'
}
export function keyLabel(code) {
  if(code===controls.sprint || code===controls.sprintRight)return 'Shift'
  return code.replace(/^Key/, '')
}
