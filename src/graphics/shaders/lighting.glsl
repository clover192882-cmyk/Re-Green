vec3 indirect(vec3 p,vec3 normal,vec3 base){
  float occlusion=0.;
  vec3 bounce=vec3(0.);
  vec2 radius=vec2(size.y/size.x,1.)*min(.32,1.15/max(-p.z,.1));
  vec2 offset=vec2(.92,.39);
  for(int i=0;i<24;i++){
    if(i>=samples)break;
    offset=mat2(-.73737,.67549,-.67549,-.73737)*offset;
    float t=(float(i)+.5)/float(samples);
    vec2 uv=screenUV+offset*radius*(.04+.96*t*t);
    if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))continue;
    vec3 delta=viewPoint(uv,texture2D(depthMap,uv).r)-p;
    float dist=length(delta);
    float weight=max(dot(normal,delta)/max(dist,.001)-.06,0.)*(1.-smoothstep(.06,1.65,dist));
    occlusion+=weight;
    bounce+=texture2D(frame,uv).rgb*weight;
  }
  return base*(1.-min(.75,ao*.035*occlusion/float(samples)))+base*bounce*gi*.035/float(samples);
}
