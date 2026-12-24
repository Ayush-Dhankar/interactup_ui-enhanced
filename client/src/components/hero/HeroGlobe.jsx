import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import { ARC_PAIRS, CAMPUS_HUBS } from '@/data/campusHubs'

const GLOBE_RADIUS = 1.92

function latLonToVec3(lat, lon, r = GLOBE_RADIUS) {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lon + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  )
}

// Clean Natural Earth shader with subtle crisp surface rim only — zero outer ring/shell.
function Earth({ isDark }) {
  const surface = useLoader(THREE.TextureLoader, '/earth/surface.webp')
  const uniforms = useMemo(
    () => ({
      surface: { value: surface },
      drift: { value: 0 },
      night: { value: isDark ? 1 : 0 },
    }),
    [surface]
  )

  useFrame((_, delta) => {
    uniforms.drift.value += Math.min(delta, 0.1) * 0.0032
    uniforms.night.value = THREE.MathUtils.lerp(
      uniforms.night.value,
      isDark ? 1 : 0,
      Math.min(1, delta * 3)
    )
  })

  return (
    <mesh
      onPointerOver={(event) => event.stopPropagation()}
      onClick={(event) => event.stopPropagation()}
    >
      <sphereGeometry args={[GLOBE_RADIUS, 96, 64]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={`
          varying vec2 mapUV;
          varying vec3 normalEye, eye;
          void main() {
            mapUV = uv;
            normalEye = normalMatrix * normal;
            vec4 pos = modelViewMatrix * vec4(position, 1.);
            eye = -pos.xyz;
            gl_Position = projectionMatrix * pos;
          }
        `}
        fragmentShader={`
          uniform sampler2D surface;
          uniform float drift, night;
          varying vec2 mapUV;
          varying vec3 normalEye, eye;
          void main() {
            vec3 n = normalize(normalEye);
            vec3 v = normalize(eye);
            vec3 sun = normalize(vec3(-.68, .72, .62));
            vec2 data = texture2D(surface, mapUV).rg;
            float land = smoothstep(.25, .75, data.r);
            float cloud = texture2D(surface, vec2(fract(mapUV.x + drift), mapUV.y)).b;
            vec3 sea = vec3(.012,.14,.40) + data.g * vec3(.025,.60,.50);
            vec3 ground = vec3(.055,.26,.32) + data.g * vec3(.62,.52,.39);
            float ice = smoothstep(.85,.97,abs(mapUV.y-.5)*2. + .06*data.g);
            vec3 base = mix(mix(sea, ground, land), vec3(.89,.97,1.), ice);
            float day = smoothstep(-.36,.95,dot(n,sun));
            float glint = pow(max(dot(n,normalize(sun+v)),0.),48.);
            base += vec3(.45,.74,.94)*glint*(1.-land);
            base = mix(base, vec3(.96,.98,1.), cloud*.80);
            vec3 color = base * (.28 + .94*day - night*.10) + vec3(.006,.02,.04);
            // Razor-subtle natural Fresnel edge only (no thick blue/white ring)
            float rim = 1. - clamp(dot(n,v),0.,1.);
            vec3 rimColor = mix(vec3(.22,.52,.82), vec3(.78,.80,.84), night);
            color += rimColor * pow(rim, 4.8) * .28;
            gl_FragColor = vec4(color,1.);
          }
        `}
      />
    </mesh>
  )
}

function TrajectoryArc({
  startVec,
  endVec,
  color,
  isHighlighted,
  isDimmed,
  speed = 0.22,
  phase = 0,
  arcIndex = 0,
  totalArcs = 12,
  introArcRef,
}) {
  const beadRef = useRef(null)
  const haloRef = useRef(null)
  const lineRef = useRef(null)

  const curve = useMemo(() => {
    const axis = startVec.clone().cross(endVec).normalize()
    const angle = startVec.angleTo(endVec)
    const height = Math.min(0.42, angle * 0.28)
    return new THREE.CatmullRomCurve3(
      Array.from({ length: 49 }, (_, i) => {
        const t = i / 48
        return startVec
          .clone()
          .applyAxisAngle(axis, angle * t)
          .setLength(startVec.length() + height * Math.sin(t * Math.PI))
      })
    )
  }, [startVec, endVec])

  const points = useMemo(() => curve.getPoints(48), [curve])

  useFrame((state) => {
    const globalIntro = introArcRef?.current ?? 1
    const staggerStart = (arcIndex / totalArcs) * 0.52
    const localProgress = THREE.MathUtils.clamp((globalIntro - staggerStart) / 0.48, 0, 1)

    const targetOpacity = (isHighlighted ? 0.96 : isDimmed ? 0.14 : 0.72) * localProgress
    if (lineRef.current?.material) {
      lineRef.current.material.opacity = targetOpacity
    }

    const t =
      localProgress < 1
        ? localProgress
        : (state.clock.elapsedTime * speed + phase) % 1
    if (beadRef.current) {
      curve.getPoint(t, beadRef.current.position)
      beadRef.current.visible = localProgress > 0.03
      beadRef.current.scale.setScalar(localProgress < 1 ? 1.35 : 1)
    }
    if (haloRef.current) {
      curve.getPoint(t, haloRef.current.position)
      haloRef.current.visible = localProgress > 0.03
      haloRef.current.scale.setScalar(localProgress < 1 ? 1.45 : 1)
    }
  })

  return (
    <group>
      <Line
        ref={lineRef}
        points={points}
        color={color}
        lineWidth={isHighlighted ? 2.6 : 1.5}
        transparent
        opacity={0.72}
      />
      <mesh ref={haloRef}>
        <sphereGeometry args={[isHighlighted ? 0.08 : 0.056, 12, 12]} />
        <meshBasicMaterial color={color} transparent opacity={isDimmed ? 0.1 : 0.36} />
      </mesh>
      <mesh ref={beadRef}>
        <sphereGeometry args={[isHighlighted ? 0.042 : 0.028, 12, 12]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={isDimmed ? 0.25 : 1} />
      </mesh>
    </group>
  )
}

function HubPin({ hub, index, total, isActive, isDark, onSelect, onHover, introPinRef }) {
  const pos = useMemo(() => latLonToVec3(hub.lat, hub.lon, GLOBE_RADIUS + 0.022), [hub.lat, hub.lon])
  const groupRef = useRef(null)
  const pingRef = useRef(null)
  const pingMatRef = useRef(null)
  const pinColor = hub.primary
    ? isDark
      ? '#FFFFFF'
      : '#1D4ED8'
    : isDark
      ? '#D4D4D8'
      : '#0891B2'

  useFrame((state) => {
    const globalPin = introPinRef?.current ?? 1
    const start = (index / total) * 0.52
    const p = THREE.MathUtils.clamp((globalPin - start) / 0.48, 0, 1)
    if (groupRef.current) {
      const pop = p < 1 ? Math.sin(p * Math.PI * 0.72) * 1.15 : 1
      groupRef.current.scale.setScalar(Math.max(0.001, pop))
      groupRef.current.visible = p > 0.02
    }
    if (!pingRef.current || !pingMatRef.current) return
    const cycle = (((state.clock.elapsedTime * 0.65 + hub.lat * 0.07) % 1) + 1) % 1
    const scale = isActive ? 1.3 + cycle * 1.9 : 0.8 + cycle * 1.8
    pingRef.current.scale.setScalar(scale)
    pingMatRef.current.opacity = (1 - cycle) * (isActive ? 0.58 : 0.36) * p
  })

  return (
    <group ref={groupRef} position={pos}>
      <mesh
        visible={false}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(hub)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          document.body.style.cursor = 'pointer'
          onHover(hub.id)
        }}
        onPointerOut={() => {
          document.body.style.cursor = ''
          onHover(null)
        }}
      >
        <sphereGeometry args={[0.16, 12, 12]} />
        <meshBasicMaterial />
      </mesh>

      <mesh ref={pingRef}>
        <sphereGeometry args={[hub.primary ? 0.082 : 0.056, 16, 16]} />
        <meshBasicMaterial
          ref={pingMatRef}
          color={pinColor}
          transparent
          opacity={0.36}
          depthWrite={false}
        />
      </mesh>
      <mesh scale={isActive ? 1.3 : 1}>
        <sphereGeometry args={[hub.primary ? 0.048 : 0.034, 16, 16]} />
        <meshBasicMaterial color={pinColor} />
      </mesh>
      <mesh>
        <sphereGeometry args={[hub.primary ? 0.02 : 0.014, 12, 12]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  )
}

function GlobeRig({
  isDark,
  activeHubId,
  onHoverHub,
  onSelectHub,
  scrollProgressRef,
  pointerRef,
  introArcRef,
  introPinRef,
  introRotRef,
}) {
  const groupRef = useRef(null)
  const floatRef = useRef(null)
  const driftRef = useRef(0)

  const hubMap = useMemo(() => {
    const map = {}
    CAMPUS_HUBS.forEach((h) => {
      map[h.id] = { ...h, vec: latLonToVec3(h.lat, h.lon, GLOBE_RADIUS + 0.022) }
    })
    return map
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current || !floatRef.current) return
    const sp = scrollProgressRef?.current ?? 0
    const px = pointerRef?.current?.x ?? state.pointer.x
    const py = pointerRef?.current?.y ?? state.pointer.y
    const rotBias = introRotRef?.current ?? 0
    const k = Math.min(1, delta * 3.8)
    const t = state.clock.elapsedTime

    floatRef.current.position.y = Math.sin(t * 0.9) * 0.065

    if (activeHubId) return
    if (Math.abs(rotBias) < 0.02) {
      driftRef.current += Math.min(delta, 0.1) * 0.058
    }

    const targetRotY = -2.78 + rotBias + driftRef.current + px * 0.18 + sp * 1.9
    const targetRotX = 0.34 + py * 0.11 + sp * 0.4
    const targetRotZ = -0.12 + Math.sin(t * 0.5) * 0.02 + sp * 0.22
    const targetScale = 1 + Math.sin(sp * Math.PI) * 0.06

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, k)
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, k)
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, k)
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, k)
    )
  })

  return (
    <group ref={floatRef}>
      <group ref={groupRef} rotation={[0.34, -2.78, -0.12]}>
        <Earth isDark={isDark} />

        {ARC_PAIRS.map(([a, b], idx) => {
          if (!hubMap[a] || !hubMap[b]) return null
          const isHighlighted = activeHubId === a || activeHubId === b
          const isDimmed = Boolean(activeHubId) && !isHighlighted
          const color = isDark
            ? ['#FFFFFF', '#E4E4E7', '#A1A1AA'][idx % 3]
            : ['#67E8F9', '#93C5FD', '#C4B5FD'][idx % 3]
          return (
            <TrajectoryArc
              key={`${a}-${b}`}
              startVec={hubMap[a].vec}
              endVec={hubMap[b].vec}
              color={color}
              isHighlighted={isHighlighted}
              isDimmed={isDimmed}
              speed={0.22 + (idx % 3) * 0.045}
              phase={idx * 0.11}
              arcIndex={idx}
              totalArcs={ARC_PAIRS.length}
              introArcRef={introArcRef}
            />
          )
        })}

        {CAMPUS_HUBS.map((hub, idx) => (
          <HubPin
            key={hub.id}
            hub={hub}
            index={idx}
            total={CAMPUS_HUBS.length}
            isActive={activeHubId === hub.id}
            isDark={isDark}
            onHover={onHoverHub}
            onSelect={onSelectHub}
            introPinRef={introPinRef}
          />
        ))}
      </group>
    </group>
  )
}

export function HeroGlobe({
  theme = 'light',
  activeHubId,
  onHoverHub,
  onSelectHub,
  scrollProgressRef,
  pointerRef,
  introArcRef,
  introPinRef,
  introRotRef,
  isVisible = true,
  onContextLost,
}) {
  const cleanupRef = useRef(null)

  useEffect(() => () => cleanupRef.current?.(), [])

  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={isVisible ? 'always' : 'never'}
      camera={{ position: [0, 0.14, 5.75], fov: 43 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        const handler = (e) => {
          e.preventDefault()
          onContextLost?.()
        }
        gl.domElement.addEventListener('webglcontextlost', handler)
        cleanupRef.current = () => {
          gl.domElement.removeEventListener('webglcontextlost', handler)
        }
      }}
      aria-hidden="true"
      className="h-full w-full"
    >
      <GlobeRig
        isDark={theme === 'dark'}
        activeHubId={activeHubId}
        onHoverHub={onHoverHub}
        onSelectHub={onSelectHub}
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        introArcRef={introArcRef}
        introPinRef={introPinRef}
        introRotRef={introRotRef}
      />
    </Canvas>
  )
}

export default HeroGlobe
