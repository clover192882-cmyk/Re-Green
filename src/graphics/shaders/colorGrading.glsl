void outputColor(vec3 color){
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
