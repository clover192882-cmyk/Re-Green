uniform sampler2D sceneColor,lastReading;
uniform vec2 size,sunUV;
uniform float delta,baseline,exposure,sunRadius;
uniform bool autoExposure,firstFrame;

// Center-weighted log luminance limits the influence of the solar disk.
float meterScene(){
  float total=0.,weights=0.;
  for(int y=0;y<10;y++)for(int x=0;x<16;x++){
    vec2 uv=(vec2(float(x),float(y))+.5)/vec2(16.,10.);
    vec2 p=uv-.5;
    float w=1./(1.+8.*dot(p,p));
    vec3 c=texture2D(sceneColor,uv).rgb;
    float luminance=dot(c,vec3(.2126,.7152,.0722))*baseline;
    total+=w*log2(clamp(luminance,.003,4.));
    weights+=w;
  }
  float compensation=clamp((log2(.14)-total/weights)*.70,-1.5,1.5);
  return log2(baseline)+compensation;
}

// Alpha is sky transmission after geometry occlusion and cloud extinction.
float sunVisibility(){
  vec2 edge=min(sunUV,1.-sunUV);
  if(min(edge.x,edge.y)<=0.)return 0.;
  vec2 radius=sunRadius*vec2(size.y/size.x,1.);
  float visible=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    visible+=texture2D(sceneColor,sunUV+vec2(float(x),float(y))*radius*.55).a;
  }
  return visible/9.*smoothstep(0.,.05,min(edge.x,edge.y));
}

void main(){
  float stops=0.;
  if(autoExposure){
    stops=meterScene();
    if(!firstFrame){
      vec4 prior=texture2D(lastReading,vec2(.5));
      float old=(prior.r+prior.a/255.)*16.-6.;
      float rate=stops<old?3.5:1.5;
      stops=mix(old,stops,1.-exp(-rate*delta));
    }
  }
  // Encode stops so the same pass also works on RGBA8-only devices.
  float total=stops+log2(exposure*.01);
  // Preserve fractional changes during slow adaptation on 8-bit targets.
  float encoded=(stops+6.)/16.*255.;
  gl_FragColor=vec4(floor(encoded)/255.,sunVisibility(),(total+6.)/16.,fract(encoded));
}
