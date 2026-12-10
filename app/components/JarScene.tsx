"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";

const MODEL_URL = "/models/ddt.glb";
const TARGET_HEIGHT = 2.6; // world units the jar is scaled to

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
    // Scroll drives a spin; idle time adds a slow turn; the pointer adds tilt.
    // With reduced motion only the pointer moves it.
    const scrollSpin = reduceMotion ? 0 : (window.scrollY / window.innerHeight) * Math.PI;
    const idle = reduceMotion ? 0 : state.clock.elapsedTime * 0.25;
    const targetY = -0.4 + idle + scrollSpin + state.pointer.x * 0.35;
    const targetX = -state.pointer.y * 0.12;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 4, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 4, delta);
  });

  return (
    <group ref={group} scale={scale}>
      <primitive object={model} />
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
        camera={{ position: [0, 0.2, 5.4], fov: 35 }}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
        className="!touch-pan-y"
        aria-label="3D jar, turns as you scroll and follows your pointer"
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 5, 4]} intensity={1.4} />
        <Suspense fallback={null}>
          <Float
            speed={reduceMotion ? 0 : 1.6}
            rotationIntensity={0.15}
            floatIntensity={reduceMotion ? 0 : 0.5}
          >
            <Jar reduceMotion={reduceMotion} />
          </Float>
          {/* Built-in light rig: no remote HDR, works offline. */}
          <Environment resolution={256}>
            <Lightformer intensity={2} position={[0, 4, -6]} scale={[10, 4, 1]} />
            <Lightformer intensity={3} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
            <Lightformer intensity={2} color="#ffd4cf" position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
            <Lightformer intensity={1.5} position={[0, 0, 6]} scale={[4, 4, 1]} />
          </Environment>
        </Suspense>
        <ContactShadows
          position={[0, -1.55, 0]}
          opacity={0.5}
          scale={5}
          blur={2.4}
          far={2.5}
          color="#5a0718"
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_URL);
