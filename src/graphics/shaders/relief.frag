#include <normal_fragment_maps>

// Derive projection axes from the face so missing or stretched UVs are safe.
vec3 axisU=weights.x>max(weights.y,weights.z)?vec3(0.,0.,1.):vec3(1.,0.,0.);
vec3 axisV=weights.y>=max(weights.x,weights.z)?vec3(0.,0.,1.):vec3(0.,1.,0.);
vec2 tile=vec2(dot(surfacePos,axisU),dot(surfacePos,axisV))*reliefScale.x;
vec2 tileDx=dFdx(tile),tileDy=dFdy(tile);
vec3 eye=cameraPosition-surfacePos;
float rangeToEye=length(eye);
float strength=1.-smoothstep(14.,31.,rangeToEye);
if(strength>0. && (normalStrength>0. || parallax>0.)){
  vec3 look=eye/max(.001,rangeToEye);
  float facing=abs(dot(face,look));
  float amount=parallax*.01*(1.-smoothstep(5.,11.,rangeToEye))*smoothstep(.08,.33,facing);
  vec4 relief=textureGrad(reliefMap,tile,tileDx,tileDy);
  if(amount>.001){
    // March at most five layers. Interpolate the first height crossing.
    vec3 tangent=look-face*dot(face,look);
    vec2 ray=vec2(dot(tangent,axisU),dot(tangent,axisV));
    vec2 strideUV=ray*reliefScale.y*amount/(5.*max(.26,facing));
    float gap=1.-relief.b;
    for(int layer=1;layer<=5;layer++){
      tile-=strideUV;
      vec4 nextSample=textureGrad(reliefMap,tile,tileDx,tileDy);
      float nextGap=1.-nextSample.b-float(layer)*.2;
      if(nextGap<=0.){
        float t=gap/max(.00001,gap-nextGap);
        relief=textureGrad(reliefMap,tile+strideUV*(1.-t),tileDx,tileDy);
        break;
      }
      gap=nextGap;
      relief=nextSample;
    }
  }
  vec2 slopeXY=(relief.rg*255.-128.)/127.;
  vec3 perturb=axisU*slopeXY.x+axisV*slopeXY.y;
  perturb-=face*dot(face,perturb);
  float nz=sqrt(max(.1,1.-dot(slopeXY,slopeXY)));
  normal=normalize(normal+mat3(viewMatrix)*perturb*(strength*normalStrength*.01/nz));
  diffuseColor.rgb*=mix(1.,relief.a,strength*max(normalStrength,parallax)*.01);
}
