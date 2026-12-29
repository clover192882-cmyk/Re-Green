#include <normal_fragment_maps>
vec2 st=mix(waterPos.xz,vec2(waterPos.z+waterPos.x,waterPos.y*.35),cascade);
vec2 drift=mix(vec2(flow,.3*flow),vec2(0.,flow*3.),cascade);
vec2 slope=texture2D(waves,st*.093+drift).rg+texture2D(waves,st.yx*.144-drift*.63).gr-vec2(.94,.98);
vec2 wavePhase=vec2(dot(st,vec2(1.6,4.3))+flow*61.,dot(st,vec2(-3.,1.7))-flow*49.);
slope+=.16*sin(wavePhase+2.*slope)+.065*sin(2.87*wavePhase.yx+flow*90.);
slope*=ripples*.005;
normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y));
