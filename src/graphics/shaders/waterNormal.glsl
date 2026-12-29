#include <normal_fragment_maps>
vec2 st=mix(waterPos.xz,vec2(waterPos.z+waterPos.x,waterPos.y*.35),cascade);
vec2 drift=mix(vec2(flow,.3*flow),vec2(0.,flow*3.),cascade);
vec2 slope=texture2D(waves,st*.093+drift).rg+texture2D(waves,st.yx*.144-drift*.63).gr-vec2(.94,.98);
normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y)*ripples*.009);
