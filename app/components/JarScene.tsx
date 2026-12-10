"use client";

import { Suspense, useMemo, useRef } from "react";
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

function Jar() {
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
    const scrollSpin = (window.scrollY / window.innerHeight) * Math.PI;
    const idle = state.clock.elapsedTime * 0.25;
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
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.3, 5.2], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      className="!touch-pan-y"
      aria-label="3D jar of More Protein Iced Matcha Latte"
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <Suspense fallback={null}>
        <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.5}>
          <Jar />
        </Float>
        {/* Built-in light rig: no remote HDR, works offline. */}
        <Environment resolution={256}>
          <Lightformer intensity={2} position={[0, 4, -6]} scale={[10, 4, 1]} />
          <Lightformer intensity={3} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
          <Lightformer intensity={2} color="#ffd4cf" position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        </Environment>
      </Suspense>
      <ContactShadows position={[0, -1.6, 0]} opacity={0.45} scale={6} blur={2.6} far={3} color="#5c0508" />
    </Canvas>
  );
}

useGLTF.preload(MODEL_URL);
