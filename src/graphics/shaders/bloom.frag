varying vec2 screenUV;
uniform sampler2D source,meter;
uniform bool extract;

void main(){
  vec2 d=vec2(.85)/vec2(textureSize(source,0));
  vec3 color=texture2D(source,screenUV).rgb*.5;
  color+=.125*(texture2D(source,screenUV+d).rgb+texture2D(source,screenUV-d).rgb
    +texture2D(source,screenUV+vec2(d.x,-d.y)).rgb+texture2D(source,screenUV+vec2(-d.x,d.y)).rgb);
  if(extract){
    color*=exp2(texture2D(meter,vec2(.5)).b*16.-6.);
    float peak=max(color.r,max(color.g,color.b));
    color*=smoothstep(.65,1.4,peak)*max(0.,peak-.55)/max(.001,peak);
  }
  gl_FragColor=vec4(color,1.);
}
