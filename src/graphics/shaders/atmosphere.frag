varying vec2 screenUV;
uniform sampler2D frame,depthMap,grain;
uniform mat4 inverseProjection,world;
uniform vec3 sunDir,moonDir;
uniform vec2 size;
uniform bool sky,multiple;
uniform float sun,moon,haze,fog,falloff,ao,gi,clouds,time;
uniform bool grading;
uniform float warmth,tint,gradeContrast,gradeSaturation;
uniform int samples;

vec3 viewPoint(vec2 coord,float depth){
  vec4 p=inverseProjection*vec4(coord*2.-1.,depth*2.-1.,1.);
  return p.xyz/p.w;
}


#include ./clouds.glsl
#include ./scattering.glsl
#include ./lighting.glsl
#include ./fog.glsl
#include ./colorGrading.glsl

void main(){
  float depth=texture2D(depthMap,screenUV).r;
  vec3 p=viewPoint(screenUV,depth);
  vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
  vec3 dir=normalize(mat3(world)*p);
  vec3 color=texture2D(frame,screenUV).rgb;
  if(depth>=1.)color=skyColor(dir);
  else{
    if(ao+gi>0.)color=indirect(p,normal,color);
    color=applyFog(p,dir,color);
  }
  outputColor(color);
}
