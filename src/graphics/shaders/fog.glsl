vec3 applyFog(vec3 p,vec3 dir,vec3 color){
  float distanceToEye=length(p);
  float k=falloff*.006;
  float h=dir.y*distanceToEye*k;
  float meanDensity=exp(-world[3].y*k)*(abs(h)<.001?1.:(1.-exp(-h))/h);
  float amount=1.-exp(-fog*.00014*max(distanceToEye-3.,0.)*meanDensity);
  vec3 air=skyRadiance(normalize(vec3(dir.x,max(dir.y,.04),dir.z)));
  return mix(color,air,amount);
}
