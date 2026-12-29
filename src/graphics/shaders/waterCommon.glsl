varying vec3 waterPos;
uniform sampler2D bed,bedDepth,waves;
uniform vec2 clipPlanes;
uniform float flow,absorption,ripples,cascade;
float linearDepth(float z){
  return clipPlanes.x*clipPlanes.y/mix(clipPlanes.y,clipPlanes.x,z);
}
