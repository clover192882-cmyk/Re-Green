varying vec3 waterPos;
uniform sampler2D bed,bedDepth,waves,cloudShadow;
uniform vec2 clipPlanes;
uniform float flow,absorption,ripples,cascade;
float linearDepth(float z){
  return clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,z);
}
uniform sampler2D mirrorMap;
uniform mat4 mirrorMatrix;
uniform bool hasReflection,sky;
uniform vec3 sunDir,moonDir;
uniform vec2 size;
#include ./scattering.glsl
