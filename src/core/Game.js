import { createRenderer } from '../graphics/Renderer.js'
import { createGraphics } from '../graphics/PostProcessing.js'
import { loadVillage } from '../world/maps/Medvil.js'
import { populate } from '../entities/Villager.js'
import { spawnTrash } from '../entities/Trash.js'
import { createPlayer } from '../player/PlayerController.js'
import { createCameraController } from '../player/CameraController.js'
import { createInventory } from '../systems/InventorySystem.js'
import { createCleanup } from '../systems/InteractionSystem.js'
import { createGarden } from '../systems/PlantingSystem.js'
import { createShop } from '../systems/ShopSystem.js'
import { createSaveSystem } from '../systems/SaveSystem.js'
import { createMenus } from '../ui/screens/GameMenu.js'
import { createInventoryUI } from '../ui/components/Inventory.js'
import { createShopUI } from '../ui/components/Shop.js'
import { createHUD } from '../ui/components/HUD.js'
import { gameState } from './GameState.js'
import { bindInput } from './InputManager.js'
import { runLoop } from './GameLoop.js'

export async function start(){
  const {renderer,camera,scene,sun}=createRenderer()
  const village=await loadVillage(scene)
  const render=createGraphics(renderer,scene,camera,sun,village.map)
  const [villagers,trash]=await Promise.all([populate(scene,village),spawnTrash(scene,village)])
  const player=await createPlayer(scene,village,villagers.blocked)
  const keys=new Set()
  const hud=createHUD()
  const inventory=createInventory()
  const backpack=createInventoryUI(keys,inventory)
  const shop=createShop(createShopUI(inventory),keys,player)
  const cleanup=createCleanup(trash,player,inventory,hud)
  const canvas=renderer.domElement
  const garden=createGarden(scene,camera,canvas,inventory,backpack,keys,villagers.blocked,village)
  const view=createCameraController(canvas,camera,player,village,garden)
  const state=gameState({garden,inventory,cleanup,player,view,keys})
  state.reset()
  const menus=createMenus(keys,()=>autosave())
  const autosave=await createSaveSystem(state.snapshot,state.restore,()=>!menus.active,menus.report)
  menus.ready()
  bindInput({keys,shop,backpack,menus,garden,cleanup,player,reset:state.reset})

  const paused=()=>menus.active || backpack.open || shop.open
  runLoop(renderer,paused,(dt,elapsed)=>{
    villagers.tick(dt)
    player.tick(dt,keys,view.yaw)
    view.update()
    garden.tick(elapsed)
    hud.showPrompt(garden,shop,cleanup)
    render(dt)
  })
}
