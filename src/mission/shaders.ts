// Original procedural materials for the illustrated flight capsule and star field.
export const normalVertex = `
varying vec3 n; varying vec2 vUv;
void main(){n=normalize(normalMatrix*normal);vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`
export const toonBody = `
varying vec3 n; uniform vec3 paper; uniform vec3 shade; uniform vec3 ink;
void main(){
  float l=dot(normalize(n),normalize(vec3(-.6,.9,.7)));
  vec3 c=mix(ink,shade,smoothstep(-.35,-.32,l));
  c=mix(c,paper,smoothstep(.08,.12,l));
  c+=.09*step(.78,l);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`
export const glass = `
varying vec3 n; varying vec2 vUv;
void main(){float edge=pow(1.-abs(normalize(n).z),2.);float line=smoothstep(.29,.32,vUv.x+vUv.y*.15)*(1.-smoothstep(.42,.45,vUv.x+vUv.y*.15));vec3 c=mix(vec3(.024,.035,.13),vec3(.25,.37,.68),vUv.y)+edge*.19+line*.22;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`
export const starsVertex = `
uniform float uTime;uniform float uWarp;attribute float seed;varying float vStar;
void main(){vec3 p=position;p.xy*=1.+uWarp*.22;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=(1.+seed*1.6)*(1.+uWarp);vStar=.4+.45*(.5+.5*sin(uTime*.55+seed*60.));}
`
export const starsFragment = `
varying float vStar;void main(){float a=1.-smoothstep(.12,.5,distance(gl_PointCoord,vec2(.5)));gl_FragColor=vec4(mix(vec3(.68,.65,.99),vec3(1.,.9,.77),vStar),vStar*a);}`

// The paper fleck is anchored in screen space so it reads as printed ink.
export const grain = `
float grain(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453)-.5;}
`
export const planetSurface =
  `
varying vec3 n; varying vec2 vUv;uniform vec3 lit;uniform vec3 shadow;uniform float world;
` +
  grain +
  `
void main(){
  float north=vUv.y*20.+sin(vUv.x*16.+sin(vUv.y*9.))*1.1;
  float band=smoothstep(-.18,.18,sin(north+cos(vUv.x*8.)));
  float dust=grain(gl_FragCoord.xy)*.04;
  float light=dot(normalize(n),normalize(vec3(-.7,.8,.55)));
  float rim=pow(1.-abs(normalize(n).z),3.);
  vec3 terrain=mix(shadow,lit,.36+.64*band);
  if(world>1.5)terrain=mix(terrain,lit,step(.63,sin(vUv.x*57.+vUv.y*14.)*cos(vUv.y*22.))*.45);
  vec3 color=mix(shadow*.44,terrain,smoothstep(-.24,.18,light))+rim*lit*.4+dust;
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}`
export const crystal = `
varying vec3 n;varying vec2 vUv;uniform float uPulse;
void main(){float rim=pow(1.-abs(normalize(n).z),2.);vec3 c=mix(vec3(.19,.055,.31),vec3(.72,.42,.92),vUv.y*.65+rim*.35);gl_FragColor=vec4(c+rim*uPulse*.12,1.);
#include <colorspace_fragment>
}`
export const skyGradient = `
vec3 skyGradient(vec2 uv,vec3 top,vec3 bottom,float horizon,float skew){return mix(bottom,top,smoothstep(0.,horizon,uv.y+uv.x*skew));}
`
export const lightbeam = `
float lightbeam(vec2 uv,float x){float axis=uv.x-uv.y*.26-x;return exp(-axis*axis*8200.)*smoothstep(0.,.8,uv.y)*.045;}
`
export const warp = `
float warp(vec2 uv,float progress){vec2 ray=uv-.5;float angle=atan(ray.y,ray.x);float streak=pow(max(0.,sin(angle*93.+sin(angle*34.)*3.)),14.);return streak*pow(length(ray),1.65)*sin(clamp(progress,0.,1.)*3.14159)*.55;}
`
export const skyEffects =
  `
varying vec2 vUv;uniform float uWarp;uniform float uBeams;uniform float uGrain;
` +
  grain +
  skyGradient +
  lightbeam +
  warp +
  `
void main(){float rays=(lightbeam(vUv,.36)+lightbeam(vUv,.55))*uBeams;
float alpha=rays+warp(vUv,uWarp)+grain(gl_FragCoord.xy)*.018*uGrain;
vec3 c=skyGradient(vUv,vec3(.79,.63,.98),vec3(.23,.16,.56),1.77,.08);
gl_FragColor=vec4(c,clamp(alpha,0.,.35));}`
export const quadVertex = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy*2.,.999,1.);}`
