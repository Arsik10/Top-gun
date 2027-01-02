// The sea: wave trains baked into one tileable map, the sky, the clouds and the coast mirrored in them, and a glittering path to the sun.
// 56 waves that fit the tile exactly, mostly running with the wind, short ones weaker than long ones. rg = slope, b = height, a = crests
export const WAVES = `precision highp float; varying vec2 vUv;
float r(float n){ return fract(sin(n*127.1)*43758.5453); }
void main(){ vec2 g=vec2(0.0); float h=0.0, e=0.0; for(int i=0;i<56;i++){ float f=float(i), m=pow(1.065,f)*2.2, a=(r(f+0.3)+r(f+7.7)+r(f+3.1)-1.5)*1.5+0.5; vec2 k=floor(vec2(cos(a),sin(a))*m+0.5); if(k==vec2(0.0)) k=vec2(1.0,0.0);
    float l=length(k), p=6.2831853*(dot(k,vUv)+r(f+1.9)), w=pow(l,-1.15)*(0.7+0.6*r(f+5.5)), s=sin(p), c=cos(p); h+=w*(1.0-2.0*pow(0.5-0.5*s,0.62)); g+=w*k*c*0.5; e+=w; }
  gl_FragColor=vec4(clamp(g*0.13+0.5,0.0,1.0),clamp(h/e*1.9+0.5,0.0,1.0),clamp((h/e-0.10)*5.0,0.0,1.0)); }`;

export const WATER_FS = `
uniform sampler2D uWave, uHm, uRefl, uRip; uniform vec4 uHmS; uniform mat4 uReflM; uniform float uReflOn, uRipOn; uniform vec3 uRipC; uniform vec3 uDeep, uShallow, uLit, uShade; uniform float uPx; varying vec3 vSky; varying float vGust;
#ifndef FINE
varying vec3 vHor, vMid; varying vec4 vAe;
#endif
vec3 wN, wBody, wMir; float wFoam, wF, wGlit;
float landAt(vec2 q){ return texture2D(uHm,(q+uHmS.xy)*uHmS.zw).r; }
#ifdef LOWQ
void water(){ vec3 P=vWPos, V=cameraPosition-P; float dist=length(V); V/=dist; vec2 q=P.xz; float f2=1.0-smoothstep(900.0,5200.0,dist), far=1.0-f2;
  vec4 b=texture2D(uWave,mat2(0.82,0.57,-0.57,0.82)*q/231.0-uTime*vec2(0.021,0.006)); vec2 n=(b.rg-0.5)*(0.9*f2+0.12); wN=normalize(vec3(-n.x,1.0,-n.y)); float d=-landAt(q);
  wFoam=smoothstep(6.5,0.5,d)*smoothstep(0.38,0.62,b.b)*0.8*float(uDeep.b>uDeep.r); wBody=mix(uDeep,uShallow,exp2(-max(d,0.0)*0.108))*(vSky*0.9+uSunCol*(0.25+0.95*uSunDir.y));
  vec3 R=reflect(-V,wN); R.y=abs(R.y)+0.015+0.03*far; float f=1.0-clamp(dot(V,wN),0.0,1.0), g=f*f; wF=(0.02+0.98*g*g*f)*(1.0-0.30*far); wMir=mix(vHor,vSky,smoothstep(0.0,0.9,R.y));
  float s=max(dot(normalize(R),uSunDir),0.0); s*=s; s*=s; s*=s; s*=s; float s3=s*s; s3*=s3; wGlit=(s3*mix(9.0,5.0,far)*mix(1.0,smoothstep(0.45,0.8,b.b)*2.4,f2)+s*0.30)*(1.0-uHaze.z); }
#else
void water(){
  vec3 P=vWPos, V=cameraPosition-P; float dist=length(V); V/=dist; vec2 q=P.xz;
  // wind: gusts roughen the water in large patches, calm lanes stay smooth
  float gust=vGust, calm=smoothstep(0.62,0.38,gust);
  float f1=1.0-smoothstep(120.0,1100.0,dist), f2=1.0-smoothstep(900.0,5200.0,dist), f3=1.0-smoothstep(2500.0,15000.0,dist);
  vec4 a=vec4(0.5,0.5,0.5,0.0), b=a, c=texture2D(uWave,mat2(0.95,-0.31,0.31,0.95)*q/1340.0-uTime*vec2(0.0075,0.002)); float px=dist*uPx; // layers that are too fine for this distance are not read at all
  if(f1>0.0) a=textureLod(uWave,q/58.0-uTime*vec2(0.046,0.018),log2(max(px*8.8,1.0))); if(f2>0.0) b=textureLod(uWave,mat2(0.82,0.57,-0.57,0.82)*q/231.0-uTime*vec2(0.021,0.006),log2(max(px*2.2,1.0)));
  vec2 n=(a.rg-0.5)*0.62*f1*(1.0-0.7*calm)+(b.rg-0.5)*0.72*f2*(1.0-0.6*calm)+(c.rg-0.5)*0.34*(0.35+0.65*f3);
#ifdef RIPPLE
  vec2 ru=(q-uRipC.xy)/uRipC.z+0.5; vec2 rb=abs(ru-0.5);
  if(uRipOn>0.0&&max(rb.x,rb.y)<0.49){ float e=1.0/256.0, fd=smoothstep(0.49,0.40,max(rb.x,rb.y))*uRipOn; float h0=texture2D(uRip,ru).r;
    vec2 g=vec2(texture2D(uRip,ru+vec2(e,0.0)).r-h0,texture2D(uRip,ru+vec2(0.0,e)).r-h0); n-=g*2.4*fd; wFoam+=smoothstep(0.16,0.5,abs(h0))*fd; }
#endif
  wN=normalize(vec3(-n.x,1.0,-n.y));
  float d=-landAt(q), fn=d<9.0&&dist<9000.0?textureLod(uNoise,q/210.0+uTime*0.006,0.0).b:0.0;
  float shore=smoothstep(7.5,0.5,d+sin(uTime*0.8+q.x*0.012+q.y*0.009)*1.2)*smoothstep(0.40,0.62,fn+0.12);
  wFoam=clamp(wFoam+shore*0.8*float(uDeep.b>uDeep.r)+b.a*a.a*0.55*f1*(1.0-calm)+c.a*b.a*0.16*f2*(1.0-calm),0.0,1.0);
  // light that comes back out of the water, brighter where a crest stands against the sun
  vec3 sky=vSky; float back=pow(max(dot(-V,normalize(uSunDir+wN*0.6)),0.0),3.0);
  wBody=mix(uDeep,uShallow,exp(-max(d,0.0)*0.075))*(sky*0.9+uSunCol*(0.25+0.95*uSunDir.y))+uShallow*uSunCol*back*0.45*smoothstep(0.55,0.95,b.b)*f2;
  // the mirror: flatter far away, where thousands of waves share one pixel
  float far=smoothstep(300.0,9000.0,dist); vec3 M=normalize(mix(wN,normalize(vec3(wN.x*0.35,1.0,wN.z*0.35)),far)), R=reflect(-V,M); R.y=abs(R.y)+0.015+0.05*far*(1.0-calm); R=normalize(R);
  wF=0.02+0.98*pow(1.0-clamp(dot(V,M),0.0,1.0),5.0); wF*=1.0-0.42*far*(1.0-calm);
#ifdef FINE
  wMir=skyLut(R);
#else
  wMir=R.y<0.34?mix(vHor,vMid,smoothstep(0.03,0.36,R.y)):mix(vMid,vSky,smoothstep(0.32,0.85,R.y));
#endif

  { float k=(uCloudY.x-P.y)/max(R.y,0.02); vec2 s=q+R.xz*k; float cv=cloudCov(s)*step(P.y,uCloudY.x)*(1.0-smoothstep(16000.0,42000.0,k)); vec3 under=uShade*0.62+uLit*0.16*(1.0-cv); wMir=mix(wMir,under,cv*0.85); }
#ifdef COAST
  if(dist<11000.0){ // the coast: walk along the mirrored ray over the height map
    float t=40.0, hit=0.0, l=0.0; for(int i=0;i<7;i++){ vec3 r=vec3(q.x+R.x*t,R.y*t,q.y+R.z*t); l=landAt(r.xz); if(l>r.y){ hit=1.0; break; } t*=1.95; }
    hit*=1.0-smoothstep(7000.0,11000.0,dist); vec3 land=(uShade*0.10+vec3(0.030,0.042,0.022))*(0.6+uSunCol*0.5); vec4 ae=aerial(P+R*t,P); wMir=mix(wMir,land*ae.a+ae.rgb,hit*0.9); }
#endif
  // sun: a broad shine and thousands of small flashes
  float ss=max(dot(R,uSunDir),0.0), pw=mix(520.0,70.0,far*(1.0-0.7*calm)); float spark=mix(1.0,smoothstep(0.52,0.9,a.b*0.5+b.b*0.5)*3.2,f2);
  wGlit=(pow(ss,pw)*mix(26.0,7.0,far)*spark+pow(ss,22.0)*0.35)*(1.0-uHaze.z);
}
#endif
void main(){ vec3 P=vWPos; wFoam=0.0;
#ifdef FINE
  vec4 ae=aerial(P,cameraPosition);
#else
  vec4 ae=vAe;
#endif
  if(ae.a<0.06){ gl_FragColor=vec4(ae.rgb+vSky*0.5*ae.a,1.0); } else { // nothing but haze out there
  water();
#ifdef MIRROR
  { vec4 rp=uReflM*vec4(P,1.0); vec2 ru=rp.xy/rp.w+wN.xz*vec2(0.10,0.16); wMir=mix(wMir,texture2D(uRefl,clamp(ru,0.002,0.998)).rgb,uReflOn*0.92); }
#endif
#ifdef LOWQ
  float cs=1.0;
#else
  float cs=1.0-0.8*cloudCov(P.xz+uSunDir.xz/max(uSunDir.y,0.2)*(uCloudY.x-P.y))*step(P.y,uCloudY.x);
#endif
  vec3 c=wBody*(1.0-wF)*(0.55+0.45*cs)+wMir*wF+uSunCol*wGlit*cs;
  c=mix(c,vec3(0.80,0.85,0.88)*(vSky*0.55+uSunCol*(0.20+0.55*uSunDir.y)*cs),wFoam);
  gl_FragColor=vec4(c*ae.a+ae.rgb,1.0); }
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// gusts and the light from overhead change so slowly that the corners of the mesh are enough for them
export const WATER_VS = (fns) => `varying vec3 vWPos, vSky; varying float vGust; uniform sampler2D uNoise; ${fns}
#ifndef FINE
varying vec3 vHor, vMid; varying vec4 vAe;
#endif
void main(){ vec4 w=modelMatrix*vec4(position,1.0); vWPos=w.xyz;
#ifndef FINE
  { vec3 v=w.xyz-cameraPosition; float l=length(v.xz)+1.0; vAe=aerial(w.xyz,cameraPosition); vHor=skyLut(normalize(vec3(v.x,0.04*l,v.z))); vMid=skyLut(normalize(vec3(v.x,0.36*l,v.z))); }
#endif
  vSky=skyLut(vec3(0.1,0.85,0.1)); vGust=textureLod(uNoise,w.xz/5200.0+uTime*0.0011,0.0).r*0.65+textureLod(uNoise,w.zx/1700.0-uTime*0.0016,0.0).g*0.35; gl_Position=projectionMatrix*viewMatrix*w; }`;
