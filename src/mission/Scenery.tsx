"use client"
import { useFrame, useThree } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as T from "three"
import { crystal, normalVertex, planetSurface, quadVertex, skyEffects } from "./shaders"
import CoreEffects from "./CoreEffects"
import { useMission } from "./store"

const palettes = [
  [0x94b9ff, 0x302579],
  [0xf3b075, 0x8e3d42],
  [0xdb9bfa, 0x4e226e],
]
const terrainSpec = [
  [0.04, 0.32, 0.018],
  [0.16, -0.27, 0.022],
  [0.08, 0.24, 0.036],
  [0.44, -0.12, 0.041],
  [0.32, 0.37, 0.025],
  [0.04, -0.38, 0.035],
  [-0.08, 0.36, 0.016],
]
export function Scenery({ reduced, low }: { reduced: boolean; low: boolean }) {
  const { world, stage } = useMission()
  const { viewport, size, camera } = useThree(),
    dims = viewport.getCurrentViewport(camera)
  const globe = useRef<T.Mesh>(null),
    fx = useRef<T.ShaderMaterial>(null),
    rocks = useRef<T.Group>(null)
  const state = useRef({ last: "", warp: 0, time: 0 })
  const sphereColors = useMemo(
    () => ({
      lit: { value: new T.Color(palettes[world][0]) },
      shadow: { value: new T.Color(palettes[world][1]) },
      world: { value: world },
    }),
    [world],
  )
  const sky = useMemo(() => ({ uWarp: { value: 0 }, uBeams: { value: 0 }, uGrain: { value: 1 } }), [])
  const glow = useMemo(() => ({ uPulse: { value: 1 } }), [])
  useFrame((_, dt) => {
    if (document.hidden) return
    const s = state.current,
      key = stage + world
    if (s.last !== key) {
      s.warp = reduced || !s.last ? 0 : 1
      s.last = key
    }
    s.warp = Math.max(0, s.warp - Math.min(0.08, dt) / 0.78)
    s.time += Math.min(0.08, dt)
    if (fx.current) {
      fx.current.uniforms.uWarp.value = s.warp
      fx.current.uniforms.uBeams.value = stage === "landing" ? 1 : 0
      fx.current.uniforms.uGrain.value = low ? 0 : 1
    }
    if (!reduced && globe.current) globe.current.rotation.y += dt * 0.06
    if (!reduced && rocks.current)
      rocks.current.children.forEach((rock, i) => {
        rock.rotation.z = Math.sin(s.time * 0.12 + i) * 0.18
        rock.rotation.y = s.time * 0.045 + i
      })
  })
  const small = size.width < 760
  return (
    <>
      <mesh frustumCulled={false} renderOrder={-2}>
        <planeGeometry />
        <shaderMaterial
          ref={fx}
          vertexShader={quadVertex}
          fragmentShader={skyEffects}
          uniforms={sky}
          transparent
          depthWrite={false}
          depthTest={false}
        />
      </mesh>
      {stage === "game" && world === 2 && !small && (
        <CoreEffects x={dims.width * 0.34} reduced={reduced} />
      )}
      {stage === "carousel" && (
        <group
          position={[dims.width * (small ? 0.2 : 0.26), dims.height * (small ? 0.27 : 0.05), -1]}
          scale={dims.height * (small ? 0.112 : 0.215)}
        >
          <mesh ref={globe} rotation={[0.06, 0.33, -0.22]}>
            <sphereGeometry args={[1, 48, 32]} />
            <shaderMaterial
              vertexShader={normalVertex}
              fragmentShader={planetSurface}
              uniforms={sphereColors}
            />
          </mesh>
          {world !== 1 && (
            <mesh rotation={[1.18, 0.12, -0.33]}>
              <ringGeometry args={[1.21, 1.48, 80]} />
              <meshBasicMaterial
                color={palettes[world][0]}
                transparent
                opacity={0.6}
                side={T.DoubleSide}
              />
            </mesh>
          )}
        </group>
      )}
      {(stage === "landing" || stage === "tutorial") && (
        <group ref={rocks}>
          {terrainSpec.slice(0, low || small ? 3 : 7).map(([x, y, r], i) => (
            <mesh
              key={i}
              position={[x * dims.width, y * dims.height, -2]}
              scale={[r * 2.4, r * 3.8, r * 2.3]}
            >
              {i % 3 === 0 ? <octahedronGeometry /> : <icosahedronGeometry />}
              {i % 3 === 0 ? (
                <shaderMaterial uniforms={glow} vertexShader={normalVertex} fragmentShader={crystal} />
              ) : (
                <meshStandardMaterial color={0x584468} flatShading />
              )}
            </mesh>
          ))}
        </group>
      )}
    </>
  )
}
