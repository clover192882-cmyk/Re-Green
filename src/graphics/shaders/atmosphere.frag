varying vec2 screenUV;
uniform sampler2D frame,depthMap;
uniform mat4 inverseProjection,world;
uniform vec3 sunDir,moonDir;
uniform vec2 size;
uniform bool sky;
uniform float haze,fog,falloff,ao,gi;
uniform int samples;

vec3 viewPoint(vec2 coord,float depth){
  vec4 p=inverseProjection*vec4(coord*2.-1.,depth*2.-1.,1.);
  return p.xyz/p.w;
}


#include ./scattering.glsl
#include ./cloudDensity.glsl
#include ./clouds.glsl
#include ./lighting.glsl
#include ./fog.glsl


void main(){
  float depth=texture2D(depthMap,screenUV).r;
  vec3 p=viewPoint(screenUV,depth);
  vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
  vec3 dir=normalize(mat3(world)*p);
  vec3 color=texture2D(frame,screenUV).rgb;
  float visibleSky=0.;
  if(depth>=1.)color=applyClouds(dir,skyColor(dir),visibleSky);
  else{
    if(ao+gi>0.)color=indirect(p,normal,color);
    color=applyFog(p,dir,color);
  }
  gl_FragColor=vec4(max(color,vec3(0.)),visibleSky);
}
