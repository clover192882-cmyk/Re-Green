import { MeshLambertMaterial } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const loader = new GLTFLoader()

// Preserve shared materials and authored colors without changing the GLB files.
export function useDiffuseMaterials(scene) {
  const converted = new Map()
  function diffuse(source) {
    if (!source.isMeshStandardMaterial) return source
    if (!converted.has(source)) {
      const {
        name, color, map, vertexColors, flatShading, side, opacity, transparent,
        alphaTest, alphaMap, depthWrite, emissive, emissiveMap, emissiveIntensity,
        normalMap, normalScale, aoMap, aoMapIntensity
      } = source
      converted.set(source, new MeshLambertMaterial({
        name, color, map, vertexColors, flatShading, side, opacity, transparent,
        alphaTest, alphaMap, depthWrite, emissive, emissiveMap, emissiveIntensity,
        normalMap, normalScale, aoMap, aoMapIntensity
      }))
    }
    return converted.get(source)
  }
  scene.traverse(node => {
    if (!node.isMesh) return
    node.material = Array.isArray(node.material)
      ? node.material.map(diffuse)
      : diffuse(node.material)
  })
}

export async function loadModel(path) {
  const model = await loader.loadAsync(import.meta.env.BASE_URL + 'assets/models/' + path + '.glb')
  useDiffuseMaterials(model.scene)
  return model
}
