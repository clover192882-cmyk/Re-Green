// Spherical atmosphere in kilometres. Integrate molecular and aerosol optical
// depths along the camera ray and along each light path.
const float earth=6371.;
const vec3 betaR=vec3(.005802,.013558,.0331);
float boundary(vec3 p,vec3 d){
  float b=dot(p,d);
  return sqrt(max(0.,b*b+6451.*6451.-dot(p,p)))-b;
}
vec2 density(vec3 p){
  return exp(-max(length(p)-earth,0.)/vec2(8.,1.2));
}
vec3 optical(vec2 depth){
  return betaR*depth.x+vec3(.00444*haze*.01)*depth.y;
}
vec3 source(vec3 p,vec3 light,vec3 dir,vec2 rho){
  float stepL=boundary(p,light)/6.;
  vec2 od=vec2(0.);
  for(int j=0;j<6;j++)od+=density(p+light*((float(j)+.5)*stepL))*stepL;
  float mu=dot(dir,light);
  float g=.76;
  float rayleigh=.059683*(1.+mu*mu);
  float mie=.079577*(1.-g*g)/pow(max(1.+g*g-2.*g*mu,.001),1.5);
  vec3 scatter=betaR*rho.x+vec3(.003996*haze*.01)*rho.y;
  vec3 direct=exp(-optical(od));
  vec3 lightIn=direct*(betaR*rho.x*rayleigh+vec3(.003996*haze*.01)*rho.y*mie);
  if(multiple){
    // Isotropic higher-order closure using the local vertical optical depth.
    vec3 bounce=.75*(1.-exp(-optical(rho*vec2(8.,1.2))*2.));
    lightIn+=scatter*direct*.079577*bounce/(1.-bounce);
  }
  return lightIn;
}
vec3 skyColor(vec3 ray){
  vec3 d=normalize(vec3(ray.x,max(.015,ray.y),ray.z));
  vec3 color=vec3(.51,.77,.91);
  if(sky){
    vec3 eye=vec3(0.,earth+.02,0.);
    float span=boundary(eye,d);
    vec3 trans=vec3(1.);
    color=vec3(0.);
    for(int i=0;i<16;i++){
      float a=float(i)/16., b=float(i+1)/16.;
      float ds=(b*b-a*a)*span;
      vec3 p=eye+d*(a*a*span+.5*ds);
      vec2 rho=density(p);
      vec3 incoming=source(p,sunDir,d,rho)*vec3(1.,.96,.88)*sun*.18;
      if(moon>0.)incoming+=source(p,moonDir,d,rho)*vec3(.55,.72,1.)*moon*.1;
      vec3 extinction=max(optical(rho),vec3(1e-8));
      vec3 segment=exp(-extinction*ds);
      color+=trans*incoming*(1.-segment)/extinction;
      trans*=segment;
    }
    color+=sun*.04*trans*smoothstep(.99985,.99996,dot(d,sunDir));
    color=mix(vec3(.66,.81,.89),color,smoothstep(-.1,.12,ray.y));
  }
  return applyClouds(ray,color);
}
