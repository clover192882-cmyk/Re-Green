varying vec2 coord;
      uniform sampler2D source,sourceDepth;
      void main(){
        gl_FragColor=texture2D(source,coord);
        gl_FragDepth=texture2D(sourceDepth,coord).r;
      }
