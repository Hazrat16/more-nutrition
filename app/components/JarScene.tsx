"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import * as THREE from "three";

const MODEL_URL = "/models/ddt.glb";
const TARGET_HEIGHT = 2.05; // world units; ~440px tall in the 661px-high canvas, like the reference

// Pose of the jar, matching the reference: leaning right, turning and tipping as you scroll.
const LEAN = -0.27;                 // z tilt (clockwise)
const TIP_START = 0.22;             // x tilt at the top of the page (lid visible)
const TIP_END = -0.45;              // x tilt once scrolled past the hero (base visible)
const TURN = Math.PI * 0.6;         // y turn across the hero scroll
const FRONT = -3.3;                 // y angle that shows the "Jam Cherry" front of the label

function Jar({ reduceMotion }: { reduceMotion: boolean }) {
  const { scene } = useGLTF(MODEL_URL);
  const group = useRef<THREE.Group>(null);

  // The model is authored ~104 units tall; normalise size and centre it once.
  const { model, scale } = useMemo(() => {
    const model = scene.clone(true);
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    model.position.sub(center);
    return { model, scale: TARGET_HEIGHT / size.y };
  }, [scene]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    // 0 at the top of the page, 1 after scrolling one screen height.
    const p = reduceMotion ? 0 : Math.min(window.scrollY / window.innerHeight, 1.5);
    // Idle motion: a slow sway and a gentle bob, always running.
    const t = reduceMotion ? 0 : state.clock.elapsedTime;
    const sway = Math.sin(t * 0.8) * 0.35;
    const bob = Math.sin(t * 1.3) * 0.06;
    const targetY = FRONT + sway + p * TURN + state.pointer.x * 0.25;
    const targetX = TIP_START + (TIP_END - TIP_START) * p + bob - state.pointer.y * 0.08;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 5, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 5, delta);
    g.position.y = reduceMotion ? 0 : Math.sin(t * 1.1) * 0.08;
  });

  return (
    // Outer group holds the fixed lean; inner group animates.
    <group rotation-z={LEAN}>
      <group ref={group} scale={scale}>
        <primitive object={model} />
      </group>
    </group>
  );
}

export default function JarScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  // Stop rendering frames once the hero scrolls out of view (saves GPU/battery).
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div ref={wrapper} className="size-full">
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.6], fov: 35 }}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
        aria-label="3D jar, turns as you scroll and follows your pointer"
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 4]} intensity={1.3} />
        <Suspense fallback={null}>
          <Jar reduceMotion={reduceMotion} />
          {/* Built-in light rig: no remote HDR, works offline. */}
          <Environment resolution={256}>
            <Lightformer intensity={2} position={[0, 4, -6]} scale={[10, 4, 1]} />
            <Lightformer intensity={3} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
            <Lightformer intensity={2} color="#ffd4cf" position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
            <Lightformer intensity={1.5} position={[0, 0, 6]} scale={[4, 4, 1]} />
          </Environment>
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_URL);
