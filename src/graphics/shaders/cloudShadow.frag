varying vec2 groundUV;
uniform vec3 sunDir,moonDir,sunGround,moonGround;
uniform bool shadows;
#include ./cloudDensity.glsl

float transmission(vec3 origin,vec3 light){
  if(light.y<=.035 || clouds<=0.)return 1.;
  float start=baseKm/light.y;
  float stepSize=(min(topKm/light.y,36.)-start)/64.;
  float depth=0.;
  for(int i=0;i<64;i++){
    vec3 p=origin+light*(start+(float(i)+.5)*stepSize);
    depth+=cloudDensity(p)*stepSize;
  }
  return exp(-5.*depth);
}

void main(){
  vec3 origin=vec3(groundUV.x-.5,0.,groundUV.y-.5)*.1;
  vec3 total=sunGround+moonGround;
  vec3 passed=sunGround*transmission(origin,sunDir)+moonGround*transmission(origin,moonDir);
  gl_FragColor=vec4(shadows?(passed+.00001)/(total+.00001):vec3(1.),1.);
}
