import{An as e,Bt as t,Pn as n,Qt as r,at as i,en as a,jt as o,mn as s,mt as c,nn as l,pn as u}from"./index-CTgNEOcq.js";function d(d,f){let p=d.extensions.has(`EXT_color_buffer_float`)&&d.extensions.has(`OES_texture_float_linear`),m=matchMedia(`(pointer:coarse)`).matches,h=new e;if(!p||m)return(e,t)=>d.render(e,t);let g=new n(1,1,{type:c,samples:Math.min(4,d.capabilities.maxSamples),generateMipmaps:!0,minFilter:o}),_=new i(1,1);g.depthTexture=_;let v=new e,y=new u,b=new r(-1,1,1,-1,0,2),x=new s({uniforms:{plate:{value:g.texture},depth:{value:_},clip:{value:v}},depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D plate;
    uniform sampler2D depth;
    uniform vec2 clip;
    varying vec2 coord;
    float eye(vec2 uv){
      float d=texture2D(depth,uv).r;
      return clip.x*clip.y/(clip.y-d*(clip.y-clip.x));
    }
    // Opposing samples cancel the gradient on a flat floor.
    float shade(float d){
      float cavity=0.;
      vec2 inv=1./vec2(textureSize(depth,0));
      vec2 axis=vec2(.816,.578);
      for(int i=0;i<10;i++){
        float pixels=2.+float(i)*min(2.5,18./d);
        vec2 delta=axis*pixels*inv;
        float r=pixels*inv.y*d;
        float a=(d-eye(coord+delta))/r;
        float b=(d-eye(coord-delta))/r;
        vec2 diff=vec2(a,b);
        vec2 slopes=clamp(diff,-1.,1.)*(1.-smoothstep(3.,12.,abs(diff)));
        cavity+=clamp(slopes.x+slopes.y-.09,0.,1.);
        axis=mat2(.362,.932,-.932,.362)*axis;
      }
      return 1.-.068*cavity*(1.-smoothstep(16.,65.,d));
    }
    void main(){
     vec3 col=texture2D(plate,coord).rgb;
     vec3 aura=textureLod(plate,coord,3.2).rgb*.45+textureLod(plate,coord,5.).rgb*.38+textureLod(plate,coord,6.4).rgb*.17;
     col*=shade(eye(coord));
     col+=.21*max(aura-.63,0.)+.017*aura;
     col+=vec3(.009,.008,.022);
     col*=vec3(1.035,.99,.997)*(1.055-.39*dot(coord-.5,coord-.5));
     gl_FragColor=vec4(col,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`}),S=new t(new l(2,2),x);y.add(S);let C=d.toneMappingExposure;return f.onDispose(()=>{g.dispose(),x.dispose(),S.geometry.dispose()}),(e,t)=>{t instanceof a&&v.set(t.near,t.far),d.getDrawingBufferSize(h),g.setSize(h.x,h.y),d.setRenderTarget(g),d.render(e,t),d.setRenderTarget(null),d.toneMappingExposure=C,d.render(y,b)}}export{d as t};