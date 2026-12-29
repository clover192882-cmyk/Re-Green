varying vec2 screenUV;
uniform sampler2D sceneColor,meter,fine,mediumGlow,wide,halo;
uniform float bloom,lensFlare;
uniform vec2 sunUV,size;
uniform vec3 sunGround;
uniform bool grading;
uniform float warmth,tint,gradeContrast,gradeSaturation;
#include ./colorGrading.glsl

float ghost(vec2 p,float radius){
  float r=length(p)/radius;
  return (1.-smoothstep(.75,1.,r))*(.3+.7*r*r);
}

vec3 flare(float visibility){
  vec2 aspect=vec2(size.x/size.y,1.);
  vec2 p=(screenUV-.5)*aspect,axis=(sunUV-.5)*aspect;
  vec2 v=p-axis;
  float r=length(v);
  vec3 light=sunGround*.12;
  // Glare and diffraction at the solar disk, plus faint internal reflections.
  float streak=exp(-abs(v.y)*370.-abs(v.x)*15.);
  float glow=.20/(1.+350.*r*r)+1.5*exp(-r*56.)+.45*streak;
  vec3 ghosts=vec3(.16,.31,.36)*ghost(p+.33*axis,.032)
    +vec3(.25,.14,.07)*ghost(p+.72*axis,.075)
    +vec3(.08,.13,.19)*ghost(p+1.14*axis,.115)
    +vec3(.26,.18,.09)*ghost(p-.56*axis,.018);
  return visibility*lensFlare*.01*(light*glow+.65*ghosts*min(1.,light.r));
}

void main(){
  vec3 reading=texture2D(meter,vec2(.5)).rgb;
  float scale=exp2(reading.b*16.-6.);
  vec3 color=texture2D(sceneColor,screenUV).rgb*scale;
  if(bloom>0.){
    vec3 glow=.24*texture2D(fine,screenUV).rgb+.26*texture2D(mediumGlow,screenUV).rgb
      +.28*texture2D(wide,screenUV).rgb+.22*texture2D(halo,screenUV).rgb;
    color+=glow*bloom*.01;
  }
  if(reading.g>0. && lensFlare>0.)color+=flare(reading.g)*scale;
  outputColor(color);
}
