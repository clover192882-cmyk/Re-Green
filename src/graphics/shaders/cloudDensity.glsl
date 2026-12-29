uniform highp sampler3D cloudVolume;
uniform vec2 drift;
uniform float clouds;
const float baseKm=1.25;
const float topKm=6.25;

float cloudDensity(vec3 p,float lod){
  if(p.y<=baseKm || p.y>=topKm || clouds<=0.)return 0.;
  // Vary each bank's height, horizontal extent and orientation in world space.
  float spacing=11.*sqrt(18./max(1.,clouds));
  vec2 tile=(p.xz-drift)/spacing+vec2(.84,.95);
  vec2 cell=floor(tile);
  vec2 hash=fract(sin(vec2(dot(cell,vec2(23.3,91.7)),dot(cell,vec2(87.1,37.7))))*4375.1);
  vec2 local=fract(tile)-.5;
  local-=(hash-.5)*.16;
  float angle=hash.x*6.283185;
  local=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*local;
  vec2 uv=local*spacing/(9.*(.78+.26*hash.y))+.5;
  float v=(p.y-baseKm)/((topKm-baseKm)*(.60+.40*hash.x));
  if(v>1. || any(greaterThan(abs(uv-.5),vec2(.5))))return 0.;
  float fade=1.-smoothstep(.42,.5,max(abs(fract(tile).x-.5),abs(fract(tile).y-.5)));
  return smoothstep(0.,.065,v)*fade*textureLod(cloudVolume,vec3(uv.x,v,uv.y),lod).r;
}

float cloudDensity(vec3 p){return cloudDensity(p,0.);}

float cloudSunlight(vec3 p,vec3 light){
  if(light.y<=0.)return 0.;
  float depth=0.,start=0.;
  for(int i=0;i<7;i++){
    float stepSize=.12*exp2(float(i)*.54);
    depth+=cloudDensity(p+light*(start+stepSize*.5))*stepSize;
    start+=stepSize;
  }
  return exp(-depth*3.8);
}
