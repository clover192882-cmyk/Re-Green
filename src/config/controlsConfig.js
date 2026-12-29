export const controls = {
  forward: 'KeyW', back: 'KeyS', left: 'KeyA', right: 'KeyD',
  jump: 'Space', reset: 'KeyR', collect: 'KeyC', shop: 'KeyB',
  inventory: 'KeyI', mode: 'Tab', soil: 'KeyP', plant: 'KeyS', water: 'KeyS',
  pause: 'Escape'
}
export function keyLabel(code) {
  return code.replace(/^Key/, '')
}
