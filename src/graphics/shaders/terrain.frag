#include <color_fragment>
vec3 face=normalize(cross(dFdx(surfacePos),dFdy(surfacePos)));
vec3 weights=abs(face);
weights/=max(dot(weights,vec3(1.)),0.001);
vec3 p=surfacePos*.34;
vec2 grainValue=texture2D(grain,p.zy).rg*weights.x+texture2D(grain,p.xz).rg*weights.y+texture2D(grain,p.xy).rg*weights.z;
diffuseColor.rgb*=1.+detail*.01*dot(grainValue-vec2(.47,.49),vec2(.85,1.15));

// Patchy grime and dried-out foliage recede as the village is replanted.
if(greenery<1.){
  vec2 weather=texture2D(grain,(surfacePos.xz+surfacePos.y*vec2(.42,.18))*.043).rg;
  float stain=smoothstep(.33,.60,weather.r+.22*(grainValue.g-.45));
  float luma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
  float green=smoothstep(.0,.04,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));
  vec3 dust=luma*mix(vec3(.72,.55,.41),vec3(1.05,.72,.27),green);
  vec3 dirty=mix(diffuseColor.rgb,dust,.48+green*.32);
  dirty*=1.-.62*stain;
  diffuseColor.rgb=mix(dirty,diffuseColor.rgb,greenery);
}
