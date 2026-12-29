import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const loader = new GLTFLoader()

export function loadModel(path) {
  return loader.loadAsync(import.meta.env.BASE_URL + 'assets/models/' + path + '.glb')
}
