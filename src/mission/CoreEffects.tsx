"use client"

import { useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as T from "three"
import { normalVertex } from "./shaders"
import { useMission } from "./store"

// Distances to the two nearest Voronoi sites define the fracture boundary.
const crack = `
vec2 hash2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
float crack(vec2 uv,float progress){
  vec2 p=uv*9.,cell=floor(p),f=fract(p);
  float first=4.,second=4.;
  for(int y=-1;y<=1;y++){for(int x=-1;x<=1;x++){
    vec2 off=vec2(float(x),float(y));
    float d=length(off+hash2(cell+off)-f);
    if(d<first){second=first;first=d;}else second=min(second,d);
  }}
  return (1.-smoothstep(.003,.035,second-first))*smoothstep(0.,.07,progress-length(uv-.5));
}`
const crystalFragment =
  `
varying vec3 n;varying vec2 vUv;uniform float uProgress;uniform float uPulse;
` +
  crack +
  `
void main(){vec3 norm=normalize(n);float rim=pow(1.-abs(norm.z),2.);
float facet=dot(norm,normalize(vec3(-.6,.8,.6)))*.5+.5;
vec3 c=mix(vec3(.12,.032,.25),vec3(.8,.52,.99),facet)+rim*.18+uPulse*.18;
gl_FragColor=vec4(mix(c,vec3(.08,.02,.1),crack(vUv,uProgress)),1.);
#include <colorspace_fragment>
}`
const pulseRing = `varying vec2 vUv;uniform float uPulse;
void main(){float r=length(vUv-.5);float edge=abs(r-mix(.16,.49,1.-uPulse));float a=1.-smoothstep(.005,.012,edge);gl_FragColor=vec4(.65,.98,.79,a*uPulse);}`
const outlineSprite = `varying vec2 vUv;
void main(){vec2 p=abs(vUv-.5);float d=p.x+p.y;float a=1.-smoothstep(.42,.48,d);vec3 c=mix(vec3(.45,.99,.68),vec3(.13,.17,.23),smoothstep(.34,.40,d));gl_FragColor=vec4(c,a);}`

export default function CoreEffects({ x, reduced }: { x: number; reduced: boolean }) {
  const core = useRef<T.ShaderMaterial>(null),
    ring = useRef<T.ShaderMaterial>(null),
    group = useRef<T.Group>(null)
  const pulse = useRef({ serial: 0, value: 0 })
  const uniforms = useMemo(() => ({ uProgress: { value: 0 }, uPulse: { value: 0 } }), [])
  const ringUniforms = useMemo(() => ({ uPulse: { value: 0 } }), [])
  useFrame((_, dt) => {
    const { damage, blockSerial } = useMission.getState()
    if (!core.current || !ring.current || !group.current) return
    if (blockSerial !== pulse.current.serial) {
      pulse.current.serial = blockSerial
      pulse.current.value = reduced ? 0 : 1
    }
    pulse.current.value = Math.max(0, pulse.current.value - Math.min(dt, 0.08) * 1.7)
    core.current.uniforms.uProgress.value = damage / 5
    core.current.uniforms.uPulse.value = pulse.current.value
    ring.current.uniforms.uPulse.value = pulse.current.value
    group.current.visible = pulse.current.value > 0
    group.current.scale.setScalar(1 + (1 - pulse.current.value) * 2)
  })
  return (
    <group position={[x, -0.2, 0]}>
      <mesh scale={[0.53, 1.15, 0.55]} rotation={[0.05, -0.3, -0.17]}>
        <octahedronGeometry />
        <shaderMaterial
          ref={core}
          vertexShader={normalVertex}
          fragmentShader={crystalFragment}
          uniforms={uniforms}
        />
      </mesh>
      <mesh position={[0, 0, 1]}>
        <planeGeometry args={[3, 3]} />
        <shaderMaterial
          ref={ring}
          transparent
          depthWrite={false}
          vertexShader={normalVertex}
          fragmentShader={pulseRing}
          uniforms={ringUniforms}
        />
      </mesh>
      <group ref={group}>
        {Array.from({ length: 8 }, (_, i) => (
          <mesh
            key={i}
            position={[Math.cos((i * Math.PI) / 4) * 0.48, Math.sin((i * Math.PI) / 4) * 0.48, 1]}
            rotation={[0, 0, i]}
          >
            <planeGeometry args={[0.065, 0.09]} />
            <shaderMaterial
              vertexShader={normalVertex}
              fragmentShader={outlineSprite}
              transparent
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}
