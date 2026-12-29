vec2 coord=gl_FragCoord.xy/vec2(textureSize(bedDepth,0));
float behind=linearDepth(texture2D(bedDepth,coord).r);
float thickness=clamp((behind-vViewPosition.z)*length(vViewPosition)/max(vViewPosition.z,.001),0.,12.);
thickness=mix(thickness,min(thickness,.45),cascade);
vec2 offset=normal.xy*.028*min(thickness,1.);
vec2 refracted=coord+offset;
if(linearDepth(texture2D(bedDepth,refracted).r)<=vViewPosition.z)refracted=coord;
vec3 transmissionRGB=exp(-vec3(1.45,.48,.30)*thickness*absorption*.01);
outgoingLight=mix(outgoingLight,texture2D(bed,refracted).rgb,transmissionRGB);
if(cascade<.5){
  vec3 eye=normalize(cameraPosition-waterPos);
  vec3 surface=normalize(vec3(slope.x,1.,slope.y));
  float facing=clamp(dot(eye,surface),0.,1.);
  vec3 ray=reflect(-eye,surface);
  vec3 environment=skyColor(normalize(vec3(ray.x,max(.012,ray.y),ray.z)));
  if(hasReflection){
    vec4 projected=mirrorMatrix*vec4(waterPos,1.);
    vec2 uv=.5+.5*projected.xy/projected.w+vec2(slope.x,slope.y)*.095;
    vec4 reflected=texture2D(mirrorMap,clamp(uv,.001,.999));
    environment=reflected.rgb+environment*(1.-reflected.a);
  }
  float fresnel=.075+.925*pow(1.-facing,4.);
  outgoingLight=mix(outgoingLight,environment,fresnel);
}
float froth=texture2D(waves,st*.39+drift*1.7).g;
float shore=(1.-smoothstep(.02,.32,thickness))*smoothstep(.32,.58,froth);
float foam=mix(.55*shore,.28+.6*smoothstep(.3,.7,froth),cascade);
outgoingLight=mix(outgoingLight,skyIrradiance*.65+sunGround*max(sunDir.y,0.)*.16,foam);
#include <opaque_fragment>
