vec3 applyClouds(vec3 ray,vec3 color){
  if(clouds>0. && ray.y>.015){
    vec2 uv=ray.xz/(ray.y+.04)*.085+vec2(time,time*.23);
    float f=texture2D(grain,uv).r*.8+texture2D(grain,uv*2.8).r*.2;
    float threshold=.78-clouds*.006;
    float mask=smoothstep(threshold,threshold+.14,f)*smoothstep(.015,.18,ray.y);
    color=mix(color,mix(vec3(.7,.79,.88),vec3(1.2,1.15,1.),f),mask*.94);
  }
  return color;
}
