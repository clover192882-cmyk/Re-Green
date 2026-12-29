vec3 applyFog(vec3 p,vec3 dir,vec3 color){
  float distanceToEye=length(p);
  float k=falloff*.006;
  float h=dir.y*distanceToEye*k;
  float meanDensity=exp(-world[3].y*k)*(abs(h)<.001?1.:(1.-exp(-h))/h);
  float amount=1.-exp(-fog*.00025*max(distanceToEye-3.,0.)*meanDensity);
  vec3 air=vec3(.61,.77,.84)+vec3(.22,.16,.09)*pow(max(dot(dir,sunDir),0.),6.)*sun*.01;
  return mix(color,air,amount);
}
