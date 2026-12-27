varying vec2 screenUV;
uniform sampler2D frame,depthMap,grain;
uniform mat4 inverseProjection,world;
uniform vec3 sunDir,moonDir;
uniform vec2 size;
uniform bool sky,multiple;
uniform float sun,moon,haze,fog,falloff,ao,gi,clouds,time;
uniform bool grading;
uniform float warmth,tint,gradeContrast,gradeSaturation;
uniform int samples;

vec3 viewPoint(vec2 coord,float depth){
  vec4 p=inverseProjection*vec4(coord*2.-1.,depth*2.-1.,1.);
  return p.xyz/p.w;
}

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
  if(clouds>0. && ray.y>.015){
    vec2 uv=ray.xz/(ray.y+.04)*.085+vec2(time,time*.23);
    float f=texture2D(grain,uv).r*.8+texture2D(grain,uv*2.8).r*.2;
    float threshold=.78-clouds*.006;
    float mask=smoothstep(threshold,threshold+.14,f)*smoothstep(.015,.18,ray.y);
    color=mix(color,mix(vec3(.7,.79,.88),vec3(1.2,1.15,1.),f),mask*.94);
  }
  return color;
}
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
void main(){
  float depth=texture2D(depthMap,screenUV).r;
  vec3 p=viewPoint(screenUV,depth);
  vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
  vec3 dir=normalize(mat3(world)*p);
  vec3 color=texture2D(frame,screenUV).rgb;
  if(depth>=1.)color=skyColor(dir);
  else{
    if(ao+gi>0.)color=indirect(p,normal,color);
    float distanceToEye=length(p);
    float k=falloff*.006;
    float h=dir.y*distanceToEye*k;
    float meanDensity=exp(-world[3].y*k)*(abs(h)<.001?1.:(1.-exp(-h))/h);
    float amount=1.-exp(-fog*.00025*max(distanceToEye-3.,0.)*meanDensity);
    vec3 air=vec3(.61,.77,.84)+vec3(.22,.16,.09)*pow(max(dot(dir,sunDir),0.),6.)*sun*.01;
    color=mix(color,air,amount);
  }
  // White balance in linear HDR, then grade the tone-mapped display range.
  if(grading){
    vec3 balance=vec3(warmth+tint*.5,-tint,-warmth+tint*.5);
    color*=exp2(balance*.01);
  }
  gl_FragColor=vec4(max(color,vec3(0.)),1.);
  #include <tonemapping_fragment>
  if(grading){
    vec3 rgb=gl_FragColor.rgb;
    float luma=dot(rgb,vec3(.2126,.7152,.0722));
    rgb=mix(vec3(luma),rgb,gradeSaturation*.01);
    // Pivot around middle gray while keeping black and white anchored.
    rgb+=(gradeContrast*.01-1.)*(rgb-.18)*(1.-rgb)*rgb/(rgb+.04);
    gl_FragColor.rgb=clamp(rgb,0.,1.);
  }
  #include <colorspace_fragment>
}
