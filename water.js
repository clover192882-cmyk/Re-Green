import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

// Preserve opaque depth and radiance for measuring the submerged view ray.
export function createWater(scene,map,camera,target,noise,settings){
  const opaque=target.clone()
  const copy=new FullScreenQuad(new T.ShaderMaterial({
    uniforms:{source:{value:opaque.texture},sourceDepth:{value:opaque.depthTexture}},
    vertexShader:'varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`varying vec2 coord;
      uniform sampler2D source,sourceDepth;
      void main(){
        gl_FragColor=texture2D(source,coord);
        gl_FragDepth=texture2D(sourceDepth,coord).r;
      }`,
    depthFunc:T.AlwaysDepth
  }))
  const shared={
    bed:{value:opaque.texture},bedDepth:{value:opaque.depthTexture},waves:{value:noise},
    clipPlanes:{value:new T.Vector2(camera.near,camera.far)},flow:{value:0},
    absorption:settings.absorption,ripples:settings.ripples
  }
  scene.traverse(o=>{if(o.isLight)o.layers.enable(1)})
  const water=['River_Water','Waterfalls'].map((name,index)=>{
    const mesh=map.getObjectByName(name)
    mesh.layers.set(1)
    const material=new T.MeshPhysicalMaterial({
      color:0x287485,metalness:0,ior:1.333,side:T.DoubleSide,roughness:.16
    })
    mesh.material=material
    material.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,shared,{cascade:{value:index}})
      shader.vertexShader='varying vec3 waterPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        waterPos=(modelMatrix*vec4(position,1.)).xyz;`)
      shader.fragmentShader=`
        varying vec3 waterPos;
        uniform sampler2D bed,bedDepth,waves;
        uniform vec2 clipPlanes;
        uniform float flow,absorption,ripples,cascade;
        float linearDepth(float z){
          return clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,z);
        }
      `+shader.fragmentShader.replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec2 st=mix(waterPos.xz,vec2(waterPos.z+waterPos.x,waterPos.y*.35),cascade);
        vec2 drift=mix(vec2(flow,.3*flow),vec2(0.,flow*3.),cascade);
        vec2 slope=texture2D(waves,st*.093+drift).rg+texture2D(waves,st.yx*.144-drift*.63).gr-vec2(.94,.98);
        normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y)*ripples*.009);
      `).replace('#include <opaque_fragment>',`
        vec2 coord=gl_FragCoord.xy/vec2(textureSize(bedDepth,0));
        float behind=linearDepth(texture2D(bedDepth,coord).r);
        float thickness=clamp((behind-vViewPosition.z)*length(vViewPosition)/max(vViewPosition.z,.001),0.,12.);
        thickness=mix(thickness,min(thickness,.45),cascade);
        vec3 transmissionRGB=exp(-vec3(1.45,.48,.30)*thickness*absorption*.01);
        vec3 viewDir=normalize(vViewPosition);
        float fresnel=.02037+.97963*pow(1.-clamp(dot(normal,viewDir),0.,1.),5.);
        vec3 reflected=reflect(-viewDir,normal)*mat3(viewMatrix);
        vec3 horizon=mix(vec3(.7,.84,.93),vec3(.16,.4,.78),clamp(reflected.y,0.,1.));
        vec3 submerged=mix(totalDiffuse,texture2D(bed,coord).rgb,transmissionRGB);
        outgoingLight=mix(submerged,horizon,fresnel)+totalSpecular;
        outgoingLight+=cascade*vec3(.22,.29,.32)*(.7+slope.y);
        #include <opaque_fragment>
      `)
    }
    return material
  })
  return (renderer,dt)=>{
    shared.flow.value+=dt*.027
    for(const material of water)material.roughness=settings.waterRoughness.value*.01
    opaque.setSize(target.width,target.height)
    renderer.setRenderTarget(opaque)
    renderer.render(scene,camera)
    renderer.setRenderTarget(target)
    copy.render(renderer)
    const mask=camera.layers.mask
    const clear=renderer.autoClear
    renderer.autoClear=false
    camera.layers.set(1)
    renderer.render(scene,camera)
    camera.layers.mask=mask
    renderer.autoClear=clear
  }
}
