"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrthographicCamera, PerformanceMonitor } from "@react-three/drei"
import { useEffect, useMemo, useRef, useState } from "react"
import * as T from "three"
import { glass, normalVertex, starsVertex, starsFragment, toonBody } from "./shaders"
import { Scenery } from "./Scenery"
import { useMission } from "./store"

function Hull({ tint }: { tint: number }) {
  const uniforms = useMemo(
    () => ({
      paper: { value: new T.Color(0xeee7e1) },
      shade: { value: new T.Color(tint) },
      ink: { value: new T.Color(0x444059) },
    }),
    [tint],
  )
  return <shaderMaterial vertexShader={normalVertex} fragmentShader={toonBody} uniforms={uniforms} />
}
function Vessel({ tint }: { tint: number }) {
  const profile = useMemo(
    () =>
      [
        [0.34, -0.6],
        [0.53, -0.46],
        [0.68, -0.12],
        [0.69, 0.13],
        [0.59, 0.37],
        [0.38, 0.58],
        [0.14, 0.65],
        [0, 0.66],
      ].map(([r, y]) => new T.Vector2(r, y)),
    [],
  )
  return (
    <group rotation={[0.14, -0.37, -0.67]}>
      <mesh>
        <latheGeometry args={[profile, 40]} />
        <Hull tint={tint} />
      </mesh>
      <mesh position={[0, 0.17, 0.553]} scale={[0.43, 0.33, 0.16]}>
        <sphereGeometry args={[1, 28, 16]} />
        <meshBasicMaterial color={0x272139} />
      </mesh>
      <mesh position={[0, 0.18, 0.615]} scale={[0.355, 0.259, 0.15]}>
        <sphereGeometry args={[1, 28, 16]} />
        <shaderMaterial vertexShader={normalVertex} fragmentShader={glass} />
      </mesh>
      {[-0.39, -0.46, -0.54, -0.63].map((y, i) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.57 - i * 0.045, 0.54 - i * 0.047, 0.076, 32]} />
          <meshStandardMaterial color={i % 2 === 0 ? 0x736d86 : 0x302d46} metalness={0.25} />
        </mesh>
      ))}
      <mesh position={[0, -0.75, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.31, 0.31, 24]} />
        <meshBasicMaterial color={0xdfadff} />
      </mesh>
      <mesh position={[0, -0.96, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.21, 0.61, 24]} />
        <meshBasicMaterial color={0xad93fb} transparent opacity={0.56} depthWrite={false} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.52, -0.22, 0]} rotation={[0, 0, side * 0.26]}>
          <mesh scale={[0.23, 0.51, 0.25]}>
            <octahedronGeometry />
            <Hull tint={tint} />
          </mesh>
          <mesh position={[0, -0.32, 0]}>
            <cylinderGeometry args={[0.115, 0.135, 0.09, 16]} />
            <meshStandardMaterial color={0x534a62} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.74, 0.03]}>
        <cylinderGeometry args={[0.014, 0.022, 0.23, 8]} />
        <meshBasicMaterial color={0xb29eae} />
      </mesh>
      <mesh position={[0, 0.87, 0.03]}>
        <sphereGeometry args={[0.045, 12, 8]} />
        <meshBasicMaterial color={0xffc97a} />
      </mesh>
      {[-0.28, 0, 0.28].map((x) => (
        <mesh key={x} position={[x, -0.22, 0.62 - Math.abs(x) * 0.12]}>
          <sphereGeometry args={[0.027, 8, 6]} />
          <meshBasicMaterial color={0x323041} />
        </mesh>
      ))}
    </group>
  )
}

function Flight({ reduced, low }: { reduced: boolean; low: boolean }) {
  const { stage, world, step, go } = useMission()
  const ship = useRef<T.Group>(null),
    stars = useRef<T.ShaderMaterial>(null),
    target = useRef({ x: 0, y: 0 }),
    engaged = useRef(false),
    held = useRef(0)
  const { size, viewport, camera } = useThree()
  const lastScene = useRef(""),
    warp = useRef(0),
    time = useRef(0)
  const field = useMemo(() => {
    const count = low ? 50 : 140,
      xyz = new Float32Array(count * 3),
      seeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const hash = (v: number) => {
        const a = Math.sin(v * 17.372) * 43472.43
        return a - Math.floor(a)
      }
      xyz.set([(hash(i + 9) - 0.5) * 18, (hash(i + 45) - 0.5) * 10, -3 - hash(i + 30) * 3], i * 3)
      seeds[i] = hash(i + 6)
    }
    return { xyz, seeds }
  }, [low])
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uWarp: { value: 0 } }), [])
  const small = size.width < 760
  const pilot = stage === "tutorial"
  const inOrbit = stage === "landing" || stage === "carousel" || stage === "finish"
  useEffect(() => {
    engaged.current = false
    held.current = 0
    target.current = { x: 0, y: 0 }
    function point(e: globalThis.PointerEvent) {
      if (e.pointerType === "touch") return
      target.current = { x: (e.clientX / innerWidth) * 2 - 1, y: 1 - (e.clientY / innerHeight) * 2 }
      engaged.current = true
    }
    function down(e: globalThis.PointerEvent) {
      if (e.pointerType === "touch" && pilot) {
        held.current = e.clientX < innerWidth / 2 ? -1 : 1
        engaged.current = true
      }
    }
    function up() {
      held.current = 0
    }
    function key(e: KeyboardEvent) {
      if (!pilot || (e.target as HTMLElement).closest("button,a")) return
      const k = e.key.toLowerCase()
      if (["arrowright", "d", "arrowleft", "a", "arrowup", "w", "arrowdown", "s"].includes(k)) {
        e.preventDefault()
        engaged.current = true
        if (k === "arrowright" || k === "d") target.current.x += 0.1
        if (k === "arrowleft" || k === "a") target.current.x -= 0.1
        if (k === "arrowup" || k === "w") target.current.y += 0.1
        if (k === "arrowdown" || k === "s") target.current.y -= 0.1
      }
    }
    window.addEventListener("pointermove", point)
    window.addEventListener("keydown", key)
    window.addEventListener("pointerdown", down)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", up)
    return () => {
      window.removeEventListener("pointermove", point)
      window.removeEventListener("keydown", key)
      window.removeEventListener("pointerdown", down)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", up)
    }
  }, [pilot])
  const cameraTarget = useMemo(() => new T.Vector3(), [])
  const destination = useMemo(() => new T.Vector3(), [])
  useFrame((frame, delta) => {
    if (!ship.current || document.hidden) return
    time.current += Math.min(delta, 0.08)
    const w = viewport.getCurrentViewport(camera).width,
      h = viewport.getCurrentViewport(camera).height
    const token = stage + world
    if (lastScene.current !== token) {
      warp.current = reduced ? 0 : 1
      lastScene.current = token
    }
    warp.current = Math.max(0, warp.current - Math.min(delta, 0.06) / 0.75)
    if (stars.current) {
      stars.current.uniforms.uTime.value = reduced ? 0 : time.current
      stars.current.uniforms.uWarp.value = warp.current
    }
    const t = target.current
    if (held.current) t.x = T.MathUtils.clamp(t.x + held.current * delta, -1, 1)
    if (inOrbit) {
      frame.camera.position.lerp(
        cameraTarget.set(reduced ? 0 : t.x * 0.24, reduced ? 0 : t.y * 0.18, 20),
        0.05,
      )
    }
    const x = pilot
      ? t.x * w * 0.47
      : (small ? 0.24 : 0.2) * w + (!reduced ? t.x * 0.13 : 0) + (stage === "landing" ? step * 0.065 : 0)
    const y = pilot
      ? t.y * h * 0.44
      : (small ? 0.2 : -0.1) * h + (!reduced ? Math.sin(time.current * 0.88) * 0.045 : 0)
    ship.current.position.lerp(destination.set(x, y, 0), reduced && !pilot ? 1 : 0.08)
    ship.current.rotation.z = T.MathUtils.lerp(ship.current.rotation.z, reduced ? 0 : -t.x * 0.17, 0.05)
    if (
      pilot &&
      engaged.current &&
      Math.hypot(ship.current.position.x - w * 0.31, ship.current.position.y) < 0.36
    ) {
      engaged.current = false
      go("briefing")
    }
  })
  const height = viewport.getCurrentViewport(camera).height
  const shipScale = inOrbit ? (small ? 0.06 : 0.091) * height : 0.067 * height
  return (
    <>
      {!inOrbit && (
        <OrthographicCamera
          makeDefault
          position={[0, 0, 20]}
          zoom={size.height / 5.2}
          near={0.1}
          far={80}
        />
      )}
      <Scenery reduced={reduced} low={low} />
      <ambientLight intensity={1.7} />
      <directionalLight position={[-3, 6, 4]} intensity={2} />
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[field.xyz, 3]} />
          <bufferAttribute attach="attributes-seed" args={[field.seeds, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={stars}
          vertexShader={starsVertex}
          fragmentShader={starsFragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
        />
      </points>
      <group ref={ship} visible={inOrbit || pilot || stage === "welcome"} scale={shipScale}>
        <Vessel tint={[0xb7afd0, 0xd6a690, 0xc1a4d0][world]} />
      </group>
      {pilot && (
        <mesh position={[viewport.getCurrentViewport(camera).width * 0.31, 0, 0]}>
          <octahedronGeometry args={[0.105]} />
          <meshBasicMaterial color={0x6ef0a0} />
        </mesh>
      )}
    </>
  )
}
export default function MissionCanvas({
  reduced,
  onReady,
  onFail,
}: {
  reduced: boolean
  onReady: () => void
  onFail: () => void
}) {
  const stage = useMission((s) => s.stage)
  const [quality, setQuality] = useState(0),
    [active, setActive] = useState(true)
  useEffect(() => {
    const change = () => setActive(!document.hidden)
    document.addEventListener("visibilitychange", change)
    return () => document.removeEventListener("visibilitychange", change)
  }, [])
  return (
    <div className="flight-canvas" aria-hidden="true">
      <Canvas
        frameloop={
          !active ? "never" : (quality >= 4 || reduced) && stage !== "tutorial" ? "demand" : "always"
        }
        camera={{ fov: 15, position: [0, 0, 20] }}
        dpr={quality >= 3 ? 1 : [1, 1.75]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0, 0)
          gl.domElement.addEventListener("webglcontextlost", onFail, { once: true })
          onReady()
        }}
      >
        <PerformanceMonitor onDecline={() => setQuality((q) => Math.min(q + 1, 4))}>
          <Flight low={quality >= 2} reduced={reduced || quality >= 4} />
        </PerformanceMonitor>
      </Canvas>
    </div>
  )
}
