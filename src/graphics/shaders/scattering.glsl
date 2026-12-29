uniform sampler2D skyMap;
uniform vec3 sunGround,moonGround,skyIrradiance;

// The worker integrates the spherical atmosphere in linear radiance.
// Concentrate latitude samples near the horizon using square-root spacing.
vec3 skyRadiance(vec3 ray){
  float azimuth=atan(ray.x,-ray.z)/6.2831853;
  float rows=float(textureSize(skyMap,0).y);
  float v=(sqrt(clamp(ray.y,0.,1.))*(rows-1.)+.5)/rows;
  if(!sky)return skyIrradiance/3.14159265;
  return texture2D(skyMap,vec2(azimuth,v)).rgb;
}
vec3 skyColor(vec3 ray){
  vec3 color=skyRadiance(ray);
  if(sky && ray.y>0.){
    float pixel=1./size.y;
    color+=sunGround*24.*(1.-smoothstep(.00465-pixel,.00465+pixel,length(ray-sunDir)));
    color+=moonGround*9.*(1.-smoothstep(.0045-pixel,.0045+pixel,length(ray-moonDir)));
  }
  return color;
}
