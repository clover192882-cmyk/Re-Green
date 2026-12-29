export const playerConfig = {
  speed: 3.6, sprintMultiplier: 1.65, jumpSpeed: 6, gravity: 18, maxStep: 0.35,
  sensitivity: 0.003, minPitch: -0.13, maxPitch: 1.35,
  cameraHeight: 2.6, cameraDistance: 5.3
}

export const inventoryConfig = {
  hotbar: 5, rows: 10, columns: 10,
  coins: 20, stack: 6, recycleReward: 1,
  starter: ['basic','daisy','bucket','loam','sunflower','compost','poppy','bottle']
}

export const interaction = { pickup: 1.65, shop: 2.85, npcRadius: 0.48, plotSize: 1.2 }
export const restorationConfig = { phases: 4, perTask: 5 }
export const autosaveMs = 3000
