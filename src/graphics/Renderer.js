import * as T from 'three'
import { addLighting } from '../world/Lighting.js'

export function createRenderer(){
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(52,1,.05,100)
  const renderer = new T.WebGLRenderer({antialias:true})
  document.body.append(renderer.domElement)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  return {scene,camera,renderer,lighting:addLighting(scene)}
}
