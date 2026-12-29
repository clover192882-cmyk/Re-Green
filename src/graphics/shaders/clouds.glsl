uniform int cloudSteps;
uniform vec3 sunCloud,moonCloud;

vec3 cloudLight(vec3 p,vec3 ray,vec3 light,vec3 irradiance){
  if(light.y<=0. || dot(irradiance,irradiance)<.000001)return vec3(0.);
  float mu=dot(ray,light);
  const float g=.72;
  float phase=.079577*(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5);
  float visibility=cloudSunlight(p,light);
  // Broader forward lobe for light scattered inside the bank.
  return irradiance*(visibility*(.025+.32*phase)+.105*pow(visibility,.25));
}

vec3 applyClouds(vec3 ray,vec3 background,out float trans){
  trans=1.;
  if(clouds<=0. || ray.y<.035)return background;
  vec3 origin=world[3].xyz*.001;
  float start=(baseKm-origin.y)/ray.y;
  float end=min((topKm-origin.y)/ray.y,36.);
  if(start>=end)return background;
  vec3 airLight=skyRadiance(ray);
  float stepSize=(end-start)/float(cloudSteps);
  vec3 seed=fract(gl_FragCoord.xyx*.1031);
  seed+=dot(seed,seed.yzx+33.33);
  float jitter=mix(.24,.76,fract((seed.x+seed.y)*seed.z));
  float lod=clamp(log2(stepSize/.12),0.,2.);
  vec3 sum=vec3(0.);
  for(int i=0;i<80;i++){
    if(i>=cloudSteps || trans<.012)break;
    float dist=start+(float(i)+jitter)*stepSize;
    vec3 p=origin+ray*dist;
    float rho=cloudDensity(p,lod);
    if(rho<.003)continue;
    float above=cloudDensity(p+vec3(0.,.65,0.))+.5*cloudDensity(p+vec3(0.,1.6,0.));
    vec3 incoming=skyIrradiance*(.105+.23*exp(-above*1.6));
    incoming+=cloudLight(p,ray,sunDir,sunCloud);
    incoming+=cloudLight(p,ray,moonDir,moonCloud);
    float opacity=1.-exp(-rho*stepSize*5.);
    vec3 air=exp(-dist*(vec3(.005802,.013558,.0331)+.00444*haze*.01));
    sum+=trans*opacity*mix(airLight,incoming,air);
    trans*=1.-opacity;
  }
  return sum+trans*background;
}
