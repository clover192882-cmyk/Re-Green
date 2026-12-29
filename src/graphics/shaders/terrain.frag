#include <color_fragment>
vec3 weights=abs(normalize(cross(dFdx(surfacePos),dFdy(surfacePos))));
weights/=max(dot(weights,vec3(1.)),0.001);
vec3 p=surfacePos*.34;
vec2 grainValue=texture2D(grain,p.zy).rg*weights.x+texture2D(grain,p.xz).rg*weights.y+texture2D(grain,p.xy).rg*weights.z;
diffuseColor.rgb*=1.+detail*.01*dot(grainValue-vec2(.47,.49),vec2(.85,1.15));
