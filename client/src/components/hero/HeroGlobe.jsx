import { useMemo, useRef } from 'react'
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

// Linear data channels: Natural Earth land mask, terrain/shelf intensity, clouds.
function Earth({ isDark }) {
  const surface = useLoader(THREE.TextureLoader, '/earth/surface.webp')
  const uniforms = useMemo(() => ({
    surface: { value: surface },
    drift: { value: 0 },
    night: { value: 0 },
  }), [surface])

  useFrame((_, delta) => {
    uniforms.drift.value += Math.min(delta, 0.1) * 0.0012
    uniforms.night.value = isDark ? 1 : 0
  })

  return (
    <mesh onPointerOver={(event) => event.stopPropagation()} onClick={(event) => event.stopPropagation()}>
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
            vec3 sea = vec3(.012,.15,.43) + data.g * vec3(.03,.68,.54);
            vec3 ground = vec3(.06,.28,.34) + data.g * vec3(.65,.54,.4);
            float ice = smoothstep(.84,.96,abs(mapUV.y-.5)*2. + .06*data.g);
            vec3 base = mix(mix(sea, ground, land), vec3(.89,.98,1.), ice);
            float day = smoothstep(-.34,.95,dot(n,sun));
            float glint = pow(max(dot(n,normalize(sun+v)),0.),42.);
            base += vec3(.48,.76,.94)*glint*(1.-land);
            base = mix(base, vec3(.96,.99,1.), cloud*.81);
            vec3 color = base * (.24 + .96*day - night*.13) + vec3(.008,.035,.10);
            float rim = 1. - clamp(dot(n,v),0.,1.);
            color += vec3(.06,.39,.85)*pow(rim,2.) + vec3(.62,.89,1.)*pow(rim,8.);
            gl_FragColor = vec4(color,1.);
          }
        `}
      />
    </mesh>
  )
}

function TrajectoryArc({ startVec, endVec, color, isHighlighted, isDimmed, speed = 0.22, phase = 0 }) {
  const beadRef = useRef(null)
  const haloRef = useRef(null)

  const curve = useMemo(() => {
    // Rotate along a great circle so long links never cut through the planet.
    const axis = startVec.clone().cross(endVec).normalize()
    const angle = startVec.angleTo(endVec)
    const height = Math.min(.46, angle * .32)
    return new THREE.CatmullRomCurve3(Array.from({ length: 49 }, (_, i) => {
      const t = i / 48
      return startVec.clone().applyAxisAngle(axis, angle * t)
        .setLength(startVec.length() + height * Math.sin(t * Math.PI))
    }))
  }, [startVec, endVec])

  const points = useMemo(() => curve.getPoints(48), [curve])

  useFrame((state) => {
    const t = (state.clock.elapsedTime * speed + phase) % 1
    if (beadRef.current) curve.getPoint(t, beadRef.current.position)
    if (haloRef.current) curve.getPoint(t, haloRef.current.position)
  })

  const arcOpacity = isHighlighted ? 0.98 : isDimmed ? 0.16 : 0.72

  return (
    <group>
      <Line
        points={points}
        color={color}
        lineWidth={isHighlighted ? 2.9 : 1.75}
        transparent
        opacity={arcOpacity}
      />
      <mesh ref={haloRef}>
        <sphereGeometry args={[isHighlighted ? 0.095 : 0.068, 12, 12]} />
        <meshBasicMaterial color={color} transparent opacity={isDimmed ? 0.12 : 0.44} />
      </mesh>
      <mesh ref={beadRef}>
        <sphereGeometry args={[isHighlighted ? 0.045 : 0.032, 12, 12]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={isDimmed ? 0.25 : 1} />
      </mesh>
    </group>
  )
}

function HubPin({ hub, isActive, isDark, onSelect, onHover }) {
  const pos = useMemo(() => latLonToVec3(hub.lat, hub.lon, GLOBE_RADIUS + 0.025), [hub.lat, hub.lon])
  const pingRef = useRef(null)
  const pingMatRef = useRef(null)
  const pinColor = hub.primary
    ? isDark
      ? '#22D3EE'
      : '#1D4ED8'
    : isDark
      ? '#A78BFA'
      : '#0891B2'

  // Expanding hotspot-ping ripple inspired by Maison Orvelle
  useFrame((state) => {
    if (!pingRef.current || !pingMatRef.current) return
    const cycle = ((state.clock.elapsedTime * 0.65 + (hub.lat * 0.07)) % 1 + 1) % 1
    const scale = isActive ? 1.35 + cycle * 2.1 : 0.8 + cycle * 1.9
    pingRef.current.scale.setScalar(scale)
    pingMatRef.current.opacity = (1 - cycle) * (isActive ? 0.62 : 0.38)
  })

  return (
    <group position={pos}>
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
        <sphereGeometry args={[hub.primary ? 0.088 : 0.062, 16, 16]} />
        <meshBasicMaterial ref={pingMatRef} color={pinColor} transparent opacity={0.38} depthWrite={false} />
      </mesh>
      <mesh scale={isActive ? 1.35 : 1}>
        <sphereGeometry args={[hub.primary ? 0.052 : 0.038, 16, 16]} />
        <meshBasicMaterial color={pinColor} />
      </mesh>
      <mesh>
        <sphereGeometry args={[hub.primary ? 0.022 : 0.016, 12, 12]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  )
}

function GlobeRig({ isDark, activeHubId, onHoverHub, onSelectHub, scrollProgressRef, pointerRef }) {
  const groupRef = useRef(null)
  const driftRef = useRef(0)

  const hubMap = useMemo(() => {
    const map = {}
    CAMPUS_HUBS.forEach((h) => {
      map[h.id] = { ...h, vec: latLonToVec3(h.lat, h.lon, GLOBE_RADIUS + 0.025) }
    })
    return map
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const sp = scrollProgressRef?.current ?? 0
    const px = pointerRef?.current?.x ?? state.pointer.x
    const py = pointerRef?.current?.y ?? state.pointer.y
    const k = Math.min(1, delta * 3.2)

    // Hold the planet steady while a pointer is acquiring a city.
    if (activeHubId) return
    driftRef.current += Math.min(delta, .1) * .055
    const targetRotY = -2.78 + driftRef.current + px * .16 + sp * .78
    const targetRotX = .32 + py * .1 + sp * .2
    const targetScale = 1 + sp * .04

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, k)
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, k)
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, k)
    )
  })

  return (
    <group ref={groupRef} rotation={[.32, -2.78, 0]}>
      <Earth isDark={isDark} />

      {ARC_PAIRS.map(([a, b], idx) => {
        const isHighlighted = activeHubId === a || activeHubId === b
        const isDimmed = Boolean(activeHubId) && !isHighlighted
        const color = ['#69edff', '#fff2b4', '#b8caff'][idx % 3]
        return (
          <TrajectoryArc
            key={`${a}-${b}`}
            startVec={hubMap[a].vec}
            endVec={hubMap[b].vec}
            color={color}
            isHighlighted={isHighlighted}
            isDimmed={isDimmed}
            speed={0.2 + (idx % 3) * 0.04}
            phase={idx * 0.14}
          />
        )
      })}

      {CAMPUS_HUBS.map((hub) => (
        <HubPin
          key={hub.id}
          hub={hub}
          isActive={activeHubId === hub.id}
          isDark={isDark}
          onHover={onHoverHub}
          onSelect={onSelectHub}
        />
      ))}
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
  isVisible = true,
  onContextLost,
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={isVisible ? 'always' : 'never'}
      camera={{ position: [0, 0.2, 5.75], fov: 43 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault()
          onContextLost?.()
        })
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
      />
    </Canvas>
  )
}

export default HeroGlobe
