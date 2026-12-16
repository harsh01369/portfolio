"use client";

// The lab: one field of particles that reshapes itself as the page scrolls.
// Every state is generated here, in code. The page text is real HTML elsewhere, so nothing depends on this canvas.

import { useEffect, useRef } from "react";
import * as THREE from "three";

const STATES = 6; // hero, platform, verifier, pages, engine, contact
// per state: where the shape stands on a wide screen (the side the text is not on) and how high the camera looks from
const SHIFT = [0.58, -0.46, 0.5, -0.48, 0.5, 0.62];
const LIFT = [0.6, 0.3, 1.8, 3.4, 1.2, 0.8];
const rand = (a: number, b: number) => a + Math.random() * (b - a);

function shapes(n: number): Float32Array[] {
  const out = Array.from({ length: STATES }, () => new Float32Array(n * 3));
  const put = (s: number, i: number, x: number, y: number, z: number) => {
    out[s][i * 3] = x; out[s][i * 3 + 1] = y; out[s][i * 3 + 2] = z;
  };
  for (let i = 0; i < n; i++) {
    // 0 and 5: a shell of rings, like a sphere sliced into latitudes
    {
      const bands = 14, band = i % bands, v = (band + 0.5) / bands, phi = Math.acos(1 - 2 * v);
      const th = Math.random() * Math.PI * 2, r = 2.4;
      const gap = Math.sin(th * 3 + band) > 0.55 ? 0.82 : 1;
      put(0, i, r * Math.sin(phi) * Math.cos(th) * gap, r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th) * gap);
      put(5, i, r * 1.15 * Math.sin(phi) * Math.cos(th), r * 1.15 * Math.cos(phi), r * 1.15 * Math.sin(phi) * Math.sin(th));
    }
    // 1: concentric rings on a tilted disc, a yantra
    {
      const ring = 1 + (i % 9), th = Math.random() * Math.PI * 2, r = ring * 0.31;
      const petals = 1 + 0.12 * Math.sin(th * (ring % 2 ? 8 : 12));
      put(1, i, r * petals * Math.cos(th), r * petals * Math.sin(th) + rand(-0.02, 0.02), Math.cos(ring * 1.7) * 0.22 + rand(-0.03, 0.03));
    }
    // 2: a cube lattice with a scan plane cut through it
    {
      const g = 11, a = i % g, b = Math.floor(i / g) % g, c = Math.floor(i / (g * g)) % g, s = 0.34;
      put(2, i, (a - g / 2) * s + rand(-0.03, 0.03), (b - g / 2) * s + rand(-0.03, 0.03), (c - g / 2) * s + rand(-0.03, 0.03));
    }
    // 3: a stack of pages, each an outline plus a few lines of text
    {
      const sheet = i % 14, y = (sheet - 7) * 0.27, w = 1.6, h = 2.2, t = Math.random();
      let x: number, z: number;
      if (t < 0.34) { x = rand(-w, w); z = Math.random() < 0.5 ? -h : h; } else if (t < 0.6) { z = rand(-h, h); x = Math.random() < 0.5 ? -w : w; } else { x = rand(-w * 0.8, w * 0.8); z = -h * 0.8 + Math.floor(Math.random() * 6) * 0.5; }
      put(3, i, x, y, z * 0.9);
    }
    // 4: clusters joined by threads, a graph
    {
      const k = i % 7, ang = (k / 7) * Math.PI * 2, cx = Math.cos(ang) * 2.1, cz = Math.sin(ang) * 2.1, cy = Math.sin(k * 1.9) * 1.1;
      if (Math.random() < 0.72) {
        const rr = Math.pow(Math.random(), 0.6) * 0.62, a = Math.random() * Math.PI * 2, b = Math.acos(rand(-1, 1));
        put(4, i, cx + rr * Math.sin(b) * Math.cos(a), cy + rr * Math.cos(b), cz + rr * Math.sin(b) * Math.sin(a));
      } else {
        const k2 = (k + 1 + Math.floor(Math.random() * 3)) % 7, a2 = (k2 / 7) * Math.PI * 2, t = Math.random();
        put(4, i, lerp(cx, Math.cos(a2) * 2.1, t), lerp(cy, Math.sin(k2 * 1.9) * 1.1, t), lerp(cz, Math.sin(a2) * 2.1, t));
      }
    }
  }
  return out;
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const VERT = /* glsl */ `
attribute vec3 p1; attribute vec3 p2; attribute vec3 p3; attribute vec3 p4; attribute vec3 p5; attribute float seed;
uniform float uW[6]; uniform float uTime; uniform vec3 uMouse; uniform float uPx; uniform float uScan; uniform float uShift;
varying float vSeed; varying float vGlow;
void main(){
  vec3 pos = position*uW[0] + p1*uW[1] + p2*uW[2] + p3*uW[3] + p4*uW[4] + p5*uW[5];
  float t = uTime*0.35 + seed*6.2831;
  pos += vec3(sin(t*1.3+pos.y), cos(t*1.1+pos.z), sin(t*0.9+pos.x)) * 0.05;
  // the cursor pushes particles away, then they drift back
  vec3 d = pos - uMouse; float m = smoothstep(1.7, 0.0, length(d));
  pos += normalize(d + 0.0001) * m * 0.55;
  // a plane of light sweeping up through the shape
  float scan = smoothstep(0.35, 0.0, abs(pos.y - uScan));
  vGlow = m*0.8 + scan; vSeed = seed;
  vec4 mv = modelViewMatrix * vec4(pos,1.0);
  gl_PointSize = (2.3 + seed*2.3 + vGlow*3.2) * uPx * (6.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
  gl_Position.x += uShift * gl_Position.w;
}`;
const FRAG = /* glsl */ `
varying float vSeed; varying float vGlow;
void main(){
  vec2 c = gl_PointCoord - 0.5; float r = length(c); if (r > 0.5) discard;
  float a = smoothstep(0.5, 0.05, r);
  vec3 base = mix(vec3(0.22,0.55,0.55), vec3(0.88,0.98,0.96), vSeed);
  vec3 hot = vec3(0.08,0.72,0.65);
  vec3 col = mix(base, hot, clamp(vGlow,0.0,1.0)) + vec3(0.9)*max(vGlow-1.0,0.0);
  gl_FragColor = vec4(col, a*(0.82 + vGlow*0.18));
}`;

export default function LabScene({ onReady }: { onReady?: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    const N = small ? 4500 : 9000;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // no WebGL on this device: the page works without the field
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr); renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);

    const sh = shapes(N);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(sh[0], 3));
    for (let s = 1; s < STATES; s++) geo.setAttribute("p" + s, new THREE.BufferAttribute(sh[s], 3));
    const seed = new Float32Array(N); for (let i = 0; i < N; i++) seed[i] = Math.random();
    geo.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
    const uniforms = { uW: { value: [1, 0, 0, 0, 0, 0] }, uTime: { value: 0 }, uMouse: { value: new THREE.Vector3(9, 9, 9) }, uPx: { value: dpr }, uScan: { value: 0 }, uShift: { value: 0 } };
    const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const points = new THREE.Points(geo, mat); points.frustumCulled = false; scene.add(points);

    // a quiet floor so the shapes stand somewhere
    const grid = new THREE.GridHelper(40, 40, 0x0b3d39, 0x0a1f1f); grid.position.y = -3.4;
    (grid.material as THREE.Material).transparent = true; (grid.material as THREE.Material).opacity = 0.5; scene.add(grid);

    const resize = () => { const w = window.innerWidth, h = window.innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    resize(); window.addEventListener("resize", resize);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => { mouse.tx = (e.clientX / window.innerWidth) * 2 - 1; mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1); window.dispatchEvent(new CustomEvent("lab-cursor", { detail: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight } })); };
    window.addEventListener("pointermove", onMove);

    // which section is centred: a fractional index, read from the DOM
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-lab]"));
    let state = 0;
    // a whole number when a section is centred, a fraction only while moving to the next one
    const readScroll = () => {
      const mid = window.innerHeight * 0.5;
      const centres = targets.map((el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2; });
      let f = centres.length - 1;
      if (mid <= centres[0]) f = 0;
      else for (let i = 0; i < centres.length - 1; i++) {
        if (mid < centres[i + 1]) { f = i + (mid - centres[i]) / Math.max(1, centres[i + 1] - centres[i]); break; }
      }
      state = f;
    };

    // the films cover the field, and several videos play there, so it stops drawing meanwhile
    let resting = false;
    const cover = document.getElementById("films");
    const watch = new IntersectionObserver(([e]) => { resting = e.intersectionRect.height > window.innerHeight * 0.6; }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) });
    if (cover) watch.observe(cover);

    let raf = 0, last = performance.now(), t = 0, shown = false; const w = [1, 0, 0, 0, 0, 0]; let cur = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (resting && shown) { last = now; return; }
      const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt; readScroll();
      cur += (state - cur) * Math.min(1, dt * 3.2);
      const base = Math.floor(cur), fr = cur - base;
      // hold each shape while its section is near the centre, then move across
      const k = Math.min(1, Math.max(0, (fr - 0.22) / 0.56)), e = k * k * (3 - 2 * k);
      for (let s = 0; s < STATES; s++) w[s] = 0;
      w[Math.min(STATES - 1, base)] += 1 - e; w[Math.min(STATES - 1, base + 1)] += e;
      uniforms.uW.value = w.slice();
      mouse.x += (mouse.tx - mouse.x) * 0.06; mouse.y += (mouse.ty - mouse.y) * 0.06;
      // the camera stays near the front so each shape reads; the shape itself turns slowly
      const lift = LIFT[base] * (1 - e) + LIFT[Math.min(STATES - 1, base + 1)] * e;
      const wide = window.innerWidth >= 900;
      uniforms.uShift.value = wide ? SHIFT[base] * (1 - e) + SHIFT[Math.min(STATES - 1, base + 1)] * e : 0;
      const turn = Math.sin(t * 0.22) * 0.55 + mouse.x * 0.35, far = wide ? 8.4 : 11.5;
      points.rotation.y = turn;
      camera.position.set(mouse.x * 0.7, lift + mouse.y * 0.5, far);
      camera.lookAt(0, 0, 0);
      uniforms.uTime.value = t; uniforms.uScan.value = Math.sin(t * 0.45) * 2.6;
      // the cursor, lifted into the plane of the shape and turned with it
      const shiftWorld = uniforms.uShift.value * far * Math.tan((42 * Math.PI) / 360) * camera.aspect;
      uniforms.uMouse.value.set(mouse.x * far * 0.38 * camera.aspect - shiftWorld, mouse.y * far * 0.38, 0.6).applyAxisAngle(new THREE.Vector3(0, 1, 0), -turn);
      renderer.render(scene, camera);
      if (!shown) { shown = true; onReady?.(); }
      if (reduced) { cancelAnimationFrame(raf); raf = 0; }
    };
    raf = requestAnimationFrame(frame);

    const onVis = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!raf && !reduced) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf); watch.disconnect(); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", onMove); document.removeEventListener("visibilitychange", onVis);
      geo.dispose(); mat.dispose(); grid.geometry.dispose(); renderer.dispose();
    };
  }, [onReady]);

  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 h-full w-full" />;
}
