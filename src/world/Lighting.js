import * as T from 'three'

export function addLighting(scene){
  scene.add(new T.HemisphereLight(0xfff9ee,0xc2d5b0,1.8))
  const sun = new T.DirectionalLight(0xffedbf,2.1)
  sun.position.set(-9,16,7)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048,2048)
  Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16})
  sun.shadow.normalBias=.025
  scene.add(sun)
  return sun
}
