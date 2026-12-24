import { useEffect, useRef, useState } from 'react'

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_dark;
uniform vec2 u_mouse;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.04;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = uv * 2.4 + u_mouse * 0.2;
  float t = u_time * 0.14;
  vec2 q = vec2(fbm(p + t), fbm(p + vec2(4.1, 2.3) - t * 0.8));
  float f = fbm(p + 1.8 * q);
  float focus = smoothstep(0.05, 0.85, uv.x);

  // Light mode: luminous pearl off-white with silk electric-blue, cyan & violet light
  vec3 lBase = vec3(0.922, 0.941, 0.976);
  vec3 lBlue = vec3(0.70, 0.83, 1.0);
  vec3 lCyan = vec3(0.64, 0.93, 0.98);
  vec3 lViolet = vec3(0.81, 0.75, 1.0);
  vec3 lightCol = mix(lBase, lBlue, smoothstep(0.28, 0.76, f));
  lightCol = mix(lightCol, lCyan, smoothstep(0.42, 0.85, q.x) * 0.55);
  lightCol = mix(lightCol, lViolet, smoothstep(0.48, 0.90, q.y) * 0.45);
  lightCol = mix(lBase, lightCol, 0.35 + focus * 0.65);

  // Dark mode: deep obsidian black with rich smoked-graphite & brushed-silver silk texture (zero navy, zero rings)
  vec3 dBase = vec3(0.039, 0.039, 0.045);
  vec3 dBlue = vec3(0.145, 0.145, 0.16);
  vec3 dCyan = vec3(0.21, 0.21, 0.23);
  vec3 dViolet = vec3(0.105, 0.105, 0.118);
  vec3 darkCol = mix(dBase, dBlue, smoothstep(0.28, 0.80, f) * 0.78);
  darkCol = mix(darkCol, dCyan, smoothstep(0.42, 0.86, q.x) * 0.48);
  darkCol = mix(darkCol, dViolet, smoothstep(0.44, 0.90, q.y) * 0.52);
  darkCol = mix(dBase, darkCol, 0.38 + focus * 0.62);

  // Subtle ambient star dust drifting cleanly without any rings around the globe
  vec3 sky = mix(lightCol, darkCol, u_dark);
  vec2 cell = uv * u_res / 44. + u_mouse * .11;
  float seed = hash(floor(cell));
  vec2 star = fract(cell) - .2 - .6 * vec2(seed, hash(floor(cell) + 3.));
  float dust = (1. - smoothstep(.003, .036, length(star))) * step(.66, seed);
  sky += dust * (.45 + .28 * sin(t * 4. + seed * 18.)) * mix(vec3(-.38, -.22, .04), vec3(.58, .58, .62), u_dark) * focus;
  gl_FragColor = vec4(sky, 1.0);
}
`

function compileShader(gl, type, src) {
  const s = gl.createShader(type)
  if (!s) return null
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s)
    return null
  }
  return s
}

export function HeroAtmosphere({ theme, pointerRef }) {
  const canvasRef = useRef(null)
  const themeRef = useRef(theme)
  const requestFrame = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    themeRef.current = theme
    requestFrame.current?.()
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    let gl = null
    try {
      gl =
        canvas.getContext('webgl', { alpha: false, antialias: false }) ||
        canvas.getContext('experimental-webgl', { alpha: false })
    } catch {
      gl = null
    }
    if (!gl) {
      setFailed(true)
      return undefined
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT)
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG)
    const prog = gl.createProgram()
    if (!vert || !frag || !prog) {
      setFailed(true)
      return undefined
    }
    gl.attachShader(prog, vert)
    gl.attachShader(prog, frag)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFailed(true)
      return undefined
    }
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uTime = gl.getUniformLocation(prog, 'u_time')
    const uDark = gl.getUniformLocation(prog, 'u_dark')
    const uMouse = gl.getUniformLocation(prog, 'u_mouse')

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(2, Math.round(canvas.clientWidth * dpr))
      canvas.height = Math.max(2, Math.round(canvas.clientHeight * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
    }
    resize()
    const onResize = () => { resize(); kick() }
    window.addEventListener('resize', onResize)

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let darkAmt = themeRef.current === 'dark' ? 1 : 0
    let raf = 0
    let inView = true
    const t0 = performance.now()

    const render = (now) => {
      raf = 0
      if (!inView || document.hidden) return
      const reduce = motion.matches
      const target = themeRef.current === 'dark' ? 1 : 0
      const snap = reduce || document.documentElement.classList.contains('iu-theme-transitioning')
      darkAmt += (target - darkAmt) * (snap ? 1 : 0.08)
      gl.uniform1f(uTime, reduce ? 0 : (now - t0) / 1000)
      gl.uniform1f(uDark, darkAmt)
      gl.uniform2f(uMouse, pointerRef?.current?.x ?? 0, pointerRef?.current?.y ?? 0)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
      if (!reduce || Math.abs(target - darkAmt) > 0.005) {
        raf = requestAnimationFrame(render)
      }
    }

    const kick = () => {
      if (!raf && inView && !document.hidden) raf = requestAnimationFrame(render)
    }

    requestFrame.current = kick
    motion.addEventListener('change', kick)
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting
      kick()
    })
    io.observe(canvas)
    const onVis = () => kick()
    document.addEventListener('visibilitychange', onVis)
    render(t0)

    return () => {
      io.disconnect()
      requestFrame.current = null
      motion.removeEventListener('change', kick)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVis)
      cancelAnimationFrame(raf)
      gl.deleteProgram(prog)
      gl.deleteShader(vert)
      gl.deleteShader(frag)
      gl.deleteBuffer(buf)
    }
  }, [pointerRef])

  if (failed) {
    return <div aria-hidden className="aurora-fallback pointer-events-none absolute inset-0" />
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-35 transition-opacity duration-500"
    />
  )
}

export default HeroAtmosphere
