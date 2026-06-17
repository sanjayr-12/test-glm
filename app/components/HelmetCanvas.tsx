"use client";

import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  ContactShadows,
  useGLTF,
  Html,
} from "@react-three/drei";
import { useInView } from "motion/react";
import * as THREE from "three";

const HELMET_URL = "/helmet.glb";

function HelmetModel() {
  const { scene } = useGLTF(HELMET_URL);
  const group = useRef<THREE.Group>(null);

  // Replace the model's materials with a premium, on-theme finish:
  // glossy black shell with a subtle Ferrari-red sheen + tinted visor.
  useMemo(() => {
    scene.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;

      const mats = Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material];

      mesh.material = mats.map((m) => {
        const name = (m?.name ?? "").toLowerCase();
        const isGlass =
          name.includes("glass") ||
          name.includes("visor") ||
          name.includes("lens") ||
          name.includes("goggle");

        if (isGlass) {
          return new THREE.MeshPhysicalMaterial({
            color: "#05060a",
            metalness: 0.1,
            roughness: 0.04,
            clearcoat: 1,
            clearcoatRoughness: 0.03,
            envMapIntensity: 2,
            transparent: true,
            opacity: 0.92,
          });
        }

        return new THREE.MeshPhysicalMaterial({
          color: "#0b0b0e",
          metalness: 0.55,
          roughness: 0.18,
          clearcoat: 1,
          clearcoatRoughness: 0.12,
          envMapIntensity: 1.6,
          sheen: 0.4,
          sheenColor: new THREE.Color("#ff2800"),
          sheenRoughness: 0.5,
        });
      });

      if (Array.isArray(mesh.material) && mesh.material.length === 1) {
        mesh.material = mesh.material[0];
      }
    });
  }, [scene]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const { x, y } = state.pointer;

    // Gentle float + smooth mouse-tracking rotation (frame-rate independent)
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      x * 0.5,
      3,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -y * 0.3,
      3,
      delta,
    );
    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      Math.sin(t * 0.8) * 0.08,
      3,
      delta,
    );
  });

  return (
    <group ref={group} scale={1.5} rotation={[0, 0, 0]}>
      <primitive object={scene} />
    </group>
  );
}

function Loader() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-red" />
        <span className="text-[0.6rem] uppercase tracking-[0.3em] text-muted">
          Loading
        </span>
      </div>
    </Html>
  );
}

export default function HelmetCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { margin: "120px" });

  return (
    <div ref={containerRef} className="absolute inset-0">
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 2]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0, 4.6], fov: 35 }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[4, 6, 5]} intensity={1.2} />
        <spotLight
          position={[-5, 4, 2]}
          angle={0.5}
          penumbra={1}
          intensity={25}
          color="#ff3a1a"
        />

        <Suspense fallback={<Loader />}>
          <HelmetModel />
          <Environment preset="city" />
        </Suspense>

        <ContactShadows
          position={[0, -1.35, 0]}
          opacity={0.45}
          scale={6}
          blur={2.6}
          far={4}
          resolution={256}
          color="#000000"
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload(HELMET_URL);
