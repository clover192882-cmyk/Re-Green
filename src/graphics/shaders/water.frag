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
