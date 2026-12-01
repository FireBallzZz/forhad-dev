"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Hero background: a 3D neural network. Layers of nodes, faint edges
 *  between neighbouring layers, and glowing pulses of "data" flowing from
 *  input to output — backend pipelines and ML in one picture. Tilts toward
 *  the pointer, drifts with scroll, re-colours with the theme, and stops
 *  rendering when off-screen or the tab is hidden. */

const LAYERS_DESKTOP = [7, 12, 16, 12, 7];
const LAYERS_MOBILE = [5, 8, 10, 8, 5];

export default function NeuralField({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    host.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, small ? 22 : 17);

    const group = new THREE.Group();
    // sit to the right on wide screens so the name stays readable
    const baseX = small ? 0 : 4.2;
    group.position.x = baseX;
    scene.add(group);

    // round, soft-edged sprite for every point (default points are squares)
    const dotCanvas = document.createElement("canvas");
    dotCanvas.width = dotCanvas.height = 64;
    const dctx = dotCanvas.getContext("2d")!;
    const grad = dctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.45, "rgba(255,255,255,0.9)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    dctx.fillStyle = grad;
    dctx.fillRect(0, 0, 64, 64);
    const dot = new THREE.CanvasTexture(dotCanvas);

    /* ---------- nodes ---------- */
    const layers = small ? LAYERS_MOBILE : LAYERS_DESKTOP;
    const spanX = small ? 10 : 14;
    const nodes: THREE.Vector3[][] = layers.map((count, li) => {
      const x = -spanX / 2 + (li / (layers.length - 1)) * spanX;
      return Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 + li * 0.6;
        const r = 2.2 + (count / 16) * 2.4;
        return new THREE.Vector3(x, Math.sin(a) * r, Math.cos(a) * r * 0.8);
      });
    });
    const flat = nodes.flat();
    const nodeGeo = new THREE.BufferGeometry().setFromPoints(flat);
    const nodeMat = new THREE.PointsMaterial({ size: 0.34, map: dot, transparent: true, opacity: 0.95, depthWrite: false });
    group.add(new THREE.Points(nodeGeo, nodeMat));

    // soft halo behind each node
    const haloMat = new THREE.PointsMaterial({ size: 1.3, map: dot, transparent: true, opacity: 0.18, depthWrite: false, blending: THREE.AdditiveBlending });
    group.add(new THREE.Points(nodeGeo, haloMat));

    /* ---------- edges between neighbouring layers ---------- */
    type Edge = { a: THREE.Vector3; b: THREE.Vector3; layer: number; to: number };
    const edges: Edge[] = [];
    const edgePts: THREE.Vector3[] = [];
    for (let l = 0; l < nodes.length - 1; l++) {
      nodes[l].forEach((a) => {
        nodes[l + 1].forEach((b, bi) => {
          // connect to a subset so it reads as a network, not a hairball
          if (Math.random() < (small ? 0.3 : 0.24)) {
            edges.push({ a, b, layer: l, to: bi });
            edgePts.push(a, b);
          }
        });
      });
    }
    const edgeGeo = new THREE.BufferGeometry().setFromPoints(edgePts);
    const edgeMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.11, depthWrite: false });
    group.add(new THREE.LineSegments(edgeGeo, edgeMat));

    /* ---------- pulses flowing input → output ---------- */
    const byLayer = (l: number) => edges.filter((e) => e.layer === l);
    const edgesFrom = nodes.map((_, l) => byLayer(l));
    const PULSES = small ? 36 : 70;
    type Pulse = { edge: Edge; t: number; speed: number };
    const pick = (l: number) => {
      const list = edgesFrom[l];
      return list[(Math.random() * list.length) | 0];
    };
    const pulses: Pulse[] = Array.from({ length: PULSES }, () => {
      const l = (Math.random() * (nodes.length - 1)) | 0;
      return { edge: pick(l), t: Math.random(), speed: 0.35 + Math.random() * 0.5 };
    });
    const pulsePos = new Float32Array(PULSES * 3);
    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePos, 3));
    const pulseMat = new THREE.PointsMaterial({ size: 0.42, map: dot, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending });
    group.add(new THREE.Points(pulseGeo, pulseMat));

    /* ---------- theme colours ---------- */
    const applyColors = () => {
      const cs = getComputedStyle(document.documentElement);
      const accent = new THREE.Color(cs.getPropertyValue("--accent").trim() || "#38bdf8");
      const text = new THREE.Color(cs.getPropertyValue("--text").trim() || "#eef0f5");
      nodeMat.color = accent;
      haloMat.color = accent;
      pulseMat.color = accent.clone().lerp(new THREE.Color("#ffffff"), 0.35);
      edgeMat.color = text;
      const light = !document.documentElement.classList.contains("dark");
      edgeMat.opacity = light ? 0.13 : 0.08;
      haloMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
      pulseMat.blending = haloMat.blending;
      haloMat.needsUpdate = pulseMat.needsUpdate = true;
    };
    applyColors();
    const mo = new MutationObserver(applyColors);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    /* ---------- interaction ---------- */
    const pointer = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    /* ---------- loop ---------- */
    let raf = 0;
    let running = false;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now / 1000;

      group.rotation.y = Math.sin(t * 0.12) * 0.35 + pointer.x * 0.25;
      group.rotation.x = -0.15 + pointer.y * 0.15;
      const scroll = Math.min(window.scrollY / window.innerHeight, 1.2);
      group.position.y = scroll * 2.5;
      group.position.x = baseX - scroll * 1.5;
      camera.position.z = (small ? 22 : 17) - scroll * 4;

      pulses.forEach((p, i) => {
        p.t += dt * p.speed;
        if (p.t >= 1) {
          const next = p.edge.layer + 1;
          // continue from the node we arrived at, or restart at the input layer
          const cont = next < nodes.length - 1 ? edgesFrom[next].filter((e) => e.a === p.edge.b) : [];
          p.edge = cont.length ? cont[(Math.random() * cont.length) | 0] : pick(0);
          p.t = 0;
        }
        const v = p.edge.a.clone().lerp(p.edge.b, p.t);
        pulsePos[i * 3] = v.x;
        pulsePos[i * 3 + 1] = v.y;
        pulsePos[i * 3 + 2] = v.z;
      });
      pulseGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
      if (running && !reduce) raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()));
    io.observe(host);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
      [nodeGeo, edgeGeo, pulseGeo].forEach((g) => g.dispose());
      [nodeMat, haloMat, edgeMat, pulseMat].forEach((m) => m.dispose());
      dot.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={ref} className={className} aria-hidden />;
}
